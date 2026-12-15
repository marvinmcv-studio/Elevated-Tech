import { HOURS } from "@/content/kb";

/**
 * Booking slots. Pure functions shared by the booking form (to show slots in the visitor's time
 * zone) and the booking API (to validate a requested slot). Times are handled as UTC instants;
 * the team's hours are defined in HOURS (Bolivia, fixed UTC−4, no daylight saving).
 */

const MIN = 60_000;

/** Every bookable slot start (ms since epoch) from `now` within the booking window. */
export function allSlots(now: number = Date.now()): number[] {
  const out: number[] = [];
  const offset = HOURS.utcOffsetMinutes * MIN;
  const earliest = now + HOURS.minNoticeHours * 60 * MIN;
  // Team-local midnight of today.
  const local = new Date(now + offset);
  const day0 = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - offset;
  for (let d = 0; d <= HOURS.daysAhead; d++) {
    const dayStart = day0 + d * 24 * 60 * MIN;
    const weekday = new Date(dayStart + offset).getUTCDay();
    if (!(HOURS.days as readonly number[]).includes(weekday)) continue;
    for (let m = HOURS.start * 60; m + HOURS.slotMinutes <= HOURS.end * 60; m += HOURS.slotMinutes) {
      const t = dayStart + m * MIN;
      if (t >= earliest) out.push(t);
    }
  }
  return out;
}

export function isValidSlot(t: number, now: number = Date.now()) {
  return Number.isInteger(t) && allSlots(now).includes(t);
}

/** Groups slot instants by calendar date in a time zone ("2026-12-15" → [t, t, …]). */
export function groupByDay(slots: number[], timeZone: string): [string, number[]][] {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
  const map = new Map<string, number[]>();
  for (const t of slots) {
    const k = fmt.format(t);
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(t);
  }
  return [...map.entries()];
}

/** UTC timestamp in iCalendar / Google Calendar format: 20261215T130000Z. */
export const calStamp = (t: number) => new Date(t).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
