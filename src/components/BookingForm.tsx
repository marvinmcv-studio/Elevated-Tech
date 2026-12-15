"use client";

import { useEffect, useMemo, useState } from "react";
import { CONTACT, HOURS, STUDIO } from "@/content/kb";
import { allSlots, calStamp, groupByDay } from "@/lib/slots";
import { track } from "@/lib/analytics";

type Meeting = { id: string; label: string; note: string };
type Need = { id: string; label: string };
type Done = { slot: number; meeting: string };

const field = "min-h-12 w-full rounded-xl border border-line bg-ink px-4 py-3 text-cream outline-none placeholder:text-muted focus:border-cream/60";

/** Four steps: meeting type, day, time (in the visitor's zone), details. Posts to /api/book. */
export function BookingForm({ meetings, needs }: { meetings: Meeting[]; needs: Need[] }) {
  const [tz, setTz] = useState("UTC");
  const [now, setNow] = useState<number | null>(null);
  const [taken, setTaken] = useState<Set<number>>(new Set());
  const [meeting, setMeeting] = useState("meet");
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<number | null>(null);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [ref, setRef] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);

  useEffect(() => {
    setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
    setNow(Date.now());
    const q = new URLSearchParams(location.search);
    const topic = q.get("topic");
    if (topic && needs.some((n) => n.id === topic)) setPicked(new Set([topic]));
    setRef(q.get("ref") ?? "");
    fetch("/api/book/")
      .then((r) => (r.ok ? r.json() : { taken: [] }))
      .then((d: { taken: number[] }) => setTaken(new Set(d.taken)))
      .catch(() => {});
  }, [needs]);

  const days = useMemo(() => (now ? groupByDay(allSlots(now).filter((t) => !taken.has(t)), tz) : []), [now, taken, tz]);
  const activeDay = day ?? days[0]?.[0] ?? null;
  const times = days.find(([d]) => d === activeDay)?.[1] ?? [];

  const fmtDay = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d, 12));
    return {
      wd: dt.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
      d: dt.toLocaleDateString("en-US", { day: "numeric", timeZone: "UTC" }),
      m: dt.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
    };
  };
  const fmtTime = (t: number) => new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz });
  const fmtFull = (t: number) => new Date(t).toLocaleString("en-US", { weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: tz });
  const meetingLabel = meetings.find((m) => m.id === meeting)?.label ?? "";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slot) {
      setStatus("error");
      setError("Pick a time first.");
      return;
    }
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/book/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slot,
          meeting,
          tz,
          ref,
          needs: [...picked],
          name: f.get("name"),
          email: f.get("email"),
          whatsapp: f.get("whatsapp"),
          business: f.get("business"),
          notes: f.get("notes"),
          company_site: f.get("company_site"),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.taken) {
          setTaken((s) => new Set([...s, slot]));
          setSlot(null);
        }
        throw new Error(data.error || "Something went wrong. Please try again, or WhatsApp us.");
      }
      track("book-submit", { meeting, needs: [...picked].join(","), ref });
      setDone({ slot, meeting: meetingLabel });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
      return;
    }
    setStatus("idle");
  }

  if (done) return <Success done={done} when={fmtFull(done.slot)} />;

  return (
    <form onSubmit={submit} className="card min-w-0 p-5 sm:p-8" aria-describedby="book-summary">
      <Step n={1} title="How should we meet?">
        <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Meeting type">
          {meetings.map((m) => (
            <label key={m.id} className={`flex min-h-12 cursor-pointer flex-col justify-center rounded-xl border px-4 py-3 text-sm transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-orange ${meeting === m.id ? "border-cream bg-cream text-ink" : "border-line hover:border-cream/50"}`}>
              <input type="radio" name="meeting" value={m.id} checked={meeting === m.id} onChange={() => setMeeting(m.id)} className="sr-only" />
              <span className="font-semibold">{m.label}</span>
              <span className={meeting === m.id ? "text-ink/70" : "text-muted"}>{m.note}</span>
            </label>
          ))}
        </div>
      </Step>

      <Step n={2} title="Pick a day">
        {now === null ? (
          <p className="text-sm text-muted">Loading available days…</p>
        ) : (
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="radiogroup" aria-label="Day">
            {days.map(([key]) => {
              const f = fmtDay(key);
              const on = key === activeDay;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => {
                    setDay(key);
                    setSlot(null);
                  }}
                  className={`flex min-h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl border text-sm ${on ? "border-cream bg-cream text-ink" : "border-line hover:border-cream/50"}`}
                >
                  <span className="mono">{f.wd}</span>
                  <span className="display text-2xl">{f.d}</span>
                  <span className="text-xs opacity-70">{f.m}</span>
                </button>
              );
            })}
          </div>
        )}
      </Step>

      <Step n={3} title="Pick a time" sub={`Shown in your time zone: ${tz.replace(/_/g, " ")}`}>
        {times.length ? (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Time">
            {times.map((t) => (
              <button key={t} type="button" role="radio" aria-checked={slot === t} onClick={() => setSlot(t)} className={`min-h-11 rounded-xl border text-sm font-semibold ${slot === t ? "border-accent bg-accent text-ink" : "border-line hover:border-cream/50"}`}>
                {fmtTime(t)}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted">{now === null ? "Loading times…" : "No times left that day. Pick another day."}</p>
        )}
      </Step>

      <Step n={4} title="About you">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Name" name="name" required autoComplete="name" />
          <Field label="Email" name="email" type="email" required autoComplete="email" />
          <Field label={meeting === "whatsapp" ? "WhatsApp (we'll call this number)" : "WhatsApp (optional)"} name="whatsapp" type="tel" required={meeting === "whatsapp"} autoComplete="tel" />
          <Field label="Business or website (optional)" name="business" autoComplete="organization" />
        </div>
        <fieldset className="mt-5">
          <legend className="text-sm text-cream-2">What do you need?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {needs.map((n) => {
              const on = picked.has(n.id);
              return (
                <label key={n.id} className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-orange ${on ? "border-cream bg-cream text-ink" : "border-line text-cream-2 hover:border-cream/50"}`}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={on}
                    onChange={() =>
                      setPicked((s) => {
                        const next = new Set(s);
                        if (next.has(n.id)) next.delete(n.id);
                        else next.add(n.id);
                        return next;
                      })
                    }
                  />
                  {n.label}
                </label>
              );
            })}
          </div>
        </fieldset>
        <label className="mt-5 block text-sm text-cream-2">
          Anything we should know? (optional)
          <textarea name="notes" rows={3} maxLength={1500} className={`${field} mt-1.5`} placeholder="What's working, what isn't, what you'd like to fix first." />
        </label>
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label>
            Leave this empty
            <input type="text" name="company_site" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        {ref ? <p className="mt-4 text-sm text-muted">We&apos;ll come ready to talk about a project like {ref.replace(/-/g, " ")}.</p> : null}
      </Step>

      <p id="book-summary" className="mt-6 rounded-xl bg-ink-3 p-4 text-sm" aria-live="polite">
        {slot ? (
          <>
            <strong>{meetingLabel}</strong>, {fmtFull(slot)} ({HOURS.callMinutes} min).
          </>
        ) : (
          "Pick a day and a time above."
        )}
      </p>
      {status === "error" ? (
        <p role="alert" className="mt-4 rounded-xl border border-accent/60 p-4 text-sm text-cream">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={status === "sending"} className="btn btn-solid mt-5 w-full disabled:opacity-60">
        {status === "sending" ? "Booking…" : "Book my free call →"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">We only use your details to prepare for the call. No newsletter.</p>
    </form>
  );
}

function Step({ n, title, sub, children }: { n: number; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <fieldset className="relative border-b border-line pb-7 pt-6 first:pt-0 last:border-0">
      <legend className="float-left mb-4 flex w-full items-baseline gap-3">
        <span className="mono text-accent">0{n}</span>
        <span className="display text-xl">{title}</span>
      </legend>
      {sub ? <p className="clear-both -mt-2 mb-3 text-xs text-muted">{sub}</p> : null}
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

function Field({ label, name, type = "text", required, autoComplete }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <label className="block text-sm text-cream-2">
      {label}
      <input name={name} type={type} required={required} autoComplete={autoComplete} maxLength={name === "email" ? 160 : 200} className={`${field} mt-1.5`} />
    </label>
  );
}

function Success({ done, when }: { done: Done; when: string }) {
  const end = done.slot + HOURS.callMinutes * 60_000;
  const title = `Free call with ${STUDIO.name}`;
  const details = `${done.meeting}. We'll send the link (or call you on WhatsApp) before the call.`;
  const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${calStamp(done.slot)}/${calStamp(end)}&details=${encodeURIComponent(details)}`;
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Elevated Tech//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${done.slot}@elevated-tech`,
    `DTSTAMP:${calStamp(Date.now())}`,
    `DTSTART:${calStamp(done.slot)}`,
    `DTEND:${calStamp(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${details}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Hi ${STUDIO.name}, I just booked a free call (${done.meeting}) for ${when}. See you then.`)}`;

  return (
    <div className="card min-w-0 p-8 sm:p-12" role="status">
      <p className="display text-5xl text-green" aria-hidden="true">
        ✓
      </p>
      <h2 className="display h2 mt-4">
        You&apos;re <em>booked.</em>
      </h2>
      <p className="lead mt-4">
        {done.meeting}, {when}. We&apos;ll confirm by email and bring a first look at where your business is losing customers.
      </p>
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <a href={gcal} target="_blank" rel="noopener" className="btn btn-cream">
          Add to Google Calendar
        </a>
        <a href={`data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`} download="elevated-tech-call.ics" className="btn btn-ghost">
          Download .ics
        </a>
        <a href={wa} target="_blank" rel="noopener" className="btn btn-ghost" data-track="whatsapp-click" data-where="booked">
          Confirm on WhatsApp
        </a>
      </div>
    </div>
  );
}
