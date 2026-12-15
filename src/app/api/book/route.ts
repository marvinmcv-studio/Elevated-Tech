import { CATEGORIES, HOURS, MEETING_TYPES, PROJECTS, STUDIO } from "@/content/kb";
import { allSlots, isValidSlot } from "@/lib/slots";
import { clientIp, rateLimited, saveBooking, setting, takenSlots } from "@/lib/bookings";

export const dynamic = "force-dynamic";

const NEEDS = new Set([...CATEGORIES.map((c) => c.id), "unsure"]);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** GET: slots that are already taken, so the form can hide them. */
export async function GET() {
  const slots = allSlots();
  const taken = slots.length ? await takenSlots(slots[0], slots[slots.length - 1]) : [];
  return Response.json({ taken }, { headers: { "Cache-Control": "no-store" } });
}

/** POST: book a slot. Validates everything, blocks double-booking, notifies the team. */
export async function POST(req: Request) {
  if (rateLimited(`book:${clientIp(req)}`, 5, 10 * 60_000)) return Response.json({ error: "Too many attempts. Please try again in a few minutes, or WhatsApp us." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }

  // Honeypot: bots fill every field. Pretend it worked.
  if (clean(body.company_site, 200)) return Response.json({ ok: true });

  const slot = Number(body.slot);
  const meeting = clean(body.meeting, 20);
  const name = clean(body.name, 100);
  const email = clean(body.email, 160);
  const whatsapp = clean(body.whatsapp, 40);
  const business = clean(body.business, 200);
  const notes = clean(body.notes, 1500);
  const tz = clean(body.tz, 60);
  const refRaw = clean(body.ref, 60);
  const ref = refRaw && (refRaw in PROJECTS || ["presence", "fullhouse", "flagship"].includes(refRaw)) ? refRaw : undefined;
  const needs = Array.isArray(body.needs) ? body.needs.map((n) => clean(n, 20)).filter((n) => NEEDS.has(n)) : [];

  const errors: string[] = [];
  if (!MEETING_TYPES.some((m) => m.id === meeting)) errors.push("Pick a meeting type.");
  if (!isValidSlot(slot)) errors.push("That time isn't available any more. Pick another one.");
  if (name.length < 2) errors.push("Tell us your name.");
  if (!EMAIL.test(email)) errors.push("Check your email address.");
  if (meeting === "whatsapp" && whatsapp.replace(/\D/g, "").length < 7) errors.push("Add the WhatsApp number we should call.");
  if (errors.length) return Response.json({ error: errors.join(" ") }, { status: 422 });

  const ok = await saveBooking({ slot, meeting, name, email, whatsapp: whatsapp || undefined, business: business || undefined, needs, notes: notes || undefined, ref, tz: tz || undefined });
  if (!ok) return Response.json({ error: "Someone just booked that time. Pick another one.", taken: true }, { status: 409 });

  // Notify the team (n8n / Zapier / Apps Script webhook). Never blocks the booking.
  const hook = await setting("BOOKING_WEBHOOK_URL");
  if (hook) {
    const when = new Date(slot).toLocaleString("en-GB", { timeZone: HOURS.timeZone, dateStyle: "full", timeStyle: "short" });
    try {
      await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "booking", studio: STUDIO.name, when: `${when} (Bolivia)`, slotUtc: new Date(slot).toISOString(), meeting, name, email, whatsapp, business, needs, notes, ref, visitorTimeZone: tz }),
        signal: AbortSignal.timeout(5000),
      });
    } catch (e) {
      console.error("[book] webhook failed", e);
    }
  } else {
    console.log("[book] new booking", new Date(slot).toISOString(), meeting, needs.join(","));
  }

  return Response.json({ ok: true, slot });
}
