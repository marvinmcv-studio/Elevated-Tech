import { ADDONS, BONUSES, CARE_PLANS, CURRENCIES, PACKAGES, type CurrencyId, type Package } from "@/content/kb";

/**
 * Pricing maths, shared by every page, the FAQ checks and the AI brief, so a number can only
 * change in one place (src/content/kb.ts).
 */

const currency = (id: CurrencyId) => CURRENCIES.find((c) => c.id === id) ?? CURRENCIES[0];

/** Converts a US$ amount to a clean local number (add-ons, care, bonuses). */
export function convert(usd: number, id: CurrencyId = "USD", monthly = false): number {
  const { factor } = currency(id);
  if (factor === 1) return usd;
  const v = usd * factor;
  if (monthly || v < 1000) return Math.max(9, Math.round(v / 10) * 10 - 1); // 336 → 339
  if (v < 10000) return Math.round(v / 10) * 10; // 1741 → 1740
  return Math.round(v / 100) * 100; // 15,770 → 15,800
}

export function money(v: number, id: CurrencyId = "USD") {
  return `${currency(id).symbol}${v.toLocaleString("en-US")}`;
}

/** One line of a package's "bought separately" breakdown. */
export type ValueLine = { label: string; usd: number };

export function valueLines(p: Package): ValueLine[] {
  const lines: ValueLine[] = p.includes.map(([id, qty]) => ({
    label: qty > 1 ? `${ADDONS[id].label} × ${qty}` : ADDONS[id].label,
    usd: ADDONS[id].price * qty,
  }));
  const plan = CARE_PLANS[p.care.plan];
  lines.push({ label: `${plan.label} × ${p.care.months} month${p.care.months > 1 ? "s" : ""}`, usd: plan.monthly * p.care.months });
  if (p.care.aiMonths) {
    lines.push({ label: `AI usage × ${p.care.aiMonths} months`, usd: (ADDONS.aiSite as { monthly: number }).monthly * p.care.aiMonths });
  }
  for (const b of p.bonuses) lines.push({ label: BONUSES[b].name, usd: BONUSES[b].value });
  return lines;
}

/** What the package would cost bought separately, in a currency. */
export function separateValue(p: Package, id: CurrencyId = "USD") {
  return valueLines(p).reduce((sum, l) => sum + convert(l.usd, id), 0);
}

export function savingsPct(p: Package, id: CurrencyId = "USD") {
  const v = separateValue(p, id);
  return Math.round((1 - p.price[id] / v) * 100);
}

export const bonusValue = (p: Package, id: CurrencyId = "USD") => p.bonuses.reduce((s, b) => s + convert(BONUSES[b].value, id), 0);

/** Two equal installments, rounded up to a whole number. */
export const installment = (p: Package, id: CurrencyId = "USD") => Math.ceil(p.price[id] / 2);

export const packageById = (id: Package["id"]) => PACKAGES.find((p) => p.id === id)!;
