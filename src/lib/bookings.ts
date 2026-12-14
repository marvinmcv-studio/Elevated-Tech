import "server-only";

/**
 * Booking storage. On Cloudflare it uses the D1 database bound as `DB` (schema in db/schema.sql);
 * the slot is the primary key, so a slot can only ever be booked once. Without D1 (local dev),
 * an in-memory store with the same behaviour is used.
 */

export type Booking = {
  slot: number;
  meeting: string;
  name: string;
  email: string;
  whatsapp?: string;
  business?: string;
  needs: string[];
  notes?: string;
  ref?: string;
  tz?: string;
};

type D1 = {
  prepare(q: string): { bind(...v: unknown[]): { run(): Promise<unknown>; all<T>(): Promise<{ results: T[] }> } };
};

async function d1(): Promise<D1 | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    return ((env as Record<string, unknown>).DB as D1) ?? null;
  } catch {
    return null;
  }
}

const memory = new Map<number, Booking>();

export async function takenSlots(from: number, to: number): Promise<number[]> {
  const db = await d1();
  if (!db) return [...memory.keys()].filter((t) => t >= from && t <= to);
  const { results } = await db.prepare("SELECT slot_start FROM bookings WHERE slot_start BETWEEN ? AND ?").bind(from, to).all<{ slot_start: number }>();
  return results.map((r) => r.slot_start);
}

/** Returns false if the slot is already taken. */
export async function saveBooking(b: Booking): Promise<boolean> {
  const db = await d1();
  if (!db) {
    if (memory.has(b.slot)) return false;
    memory.set(b.slot, b);
    return true;
  }
  try {
    await db
      .prepare("INSERT INTO bookings (slot_start, created_at, meeting, name, email, whatsapp, business, needs, notes, ref, tz) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(b.slot, Date.now(), b.meeting, b.name, b.email, b.whatsapp ?? null, b.business ?? null, b.needs.join(", "), b.notes ?? null, b.ref ?? null, b.tz ?? null)
      .run();
    return true;
  } catch (e) {
    if (String(e).includes("UNIQUE") || String(e).includes("PRIMARY")) return false;
    throw e;
  }
}

/** Reads a server-side setting from the Cloudflare env, falling back to process.env. */
export async function setting(name: string): Promise<string | undefined> {
  if (process.env[name]) return process.env[name];
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const v = (env as Record<string, unknown>)[name];
    return typeof v === "string" ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Best-effort, per-isolate rate limit. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

export const clientIp = (req: Request) => req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "anon";
