"use client";

import Link from "next/link";
import { useState } from "react";
import { ADDONS, BONUSES, CARE_PLANS, CURRENCIES, HOURLY_RATE, PACKAGES, PRICING, bookHref, caseHref, categoryById, type CurrencyId } from "@/content/kb";
import { bonusValue, convert, installment, money, savingsPct, separateValue, valueLines } from "@/lib/pricing";

/**
 * Package cards (and, with `full`, add-ons and care plans) with a currency switch.
 * Server-rendered in US$; the switch only changes the numbers shown.
 */
export function Pricing({ full = false }: { full?: boolean }) {
  const [cur, setCur] = useState<CurrencyId>("USD");
  const m = (usd: number, monthly = false) => money(convert(usd, cur, monthly), cur);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Currency">
        <span className="mono mr-2 text-muted">Show prices in</span>
        {CURRENCIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCur(c.id)}
            aria-pressed={cur === c.id}
            className={`min-h-11 min-w-11 rounded-full border px-3 text-sm font-semibold ${cur === c.id ? "border-cream bg-cream text-ink" : "border-line text-cream-2 hover:border-cream/50"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul className="grid gap-4 lg:grid-cols-3">
        {PACKAGES.map((p) => {
          const value = separateValue(p, cur);
          const svc = categoryById(p.example.service);
          return (
            <li
              key={p.id}
              className={`relative flex flex-col rounded-[18px] border p-7 ${p.featured ? "border-accent bg-[linear-gradient(180deg,#2a1210,#161414_45%)] lg:-my-3 lg:py-10" : "border-line bg-ink-2"}`}
            >
              {p.badge ? <p className="mono absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-ink">{p.badge}</p> : null}
              <p className="mono text-muted">Live in {p.weeks}</p>
              <h3 className="display mt-2 text-3xl">{p.name}</h3>
              <p className="em mt-1 text-xl">{p.promise}</p>
              <p className="display mt-6 text-5xl">{money(p.price[cur], cur)}</p>
              <p className="mt-2 text-sm">
                <span className="font-semibold text-green">Save {savingsPct(p, cur)}%</span>{" "}
                <span className="text-muted">
                  · <s>{money(value, cur)}</s> bought separately
                </span>
              </p>
              <p className="mt-5 text-sm text-cream-2">
                <strong className="text-cream">Best for:</strong> {p.for}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5">
                    <span className="text-green" aria-hidden="true">
                      ✓
                    </span>
                    {h}
                  </li>
                ))}
                <li className="flex gap-2.5">
                  <span className="text-green" aria-hidden="true">
                    ✓
                  </span>
                  {p.careLabel}
                </li>
              </ul>
              <div className="mt-6 rounded-xl border border-dashed border-line p-4">
                <p className="text-sm font-semibold">
                  Free bonuses, worth <s className="text-muted">{money(bonusValue(p, cur), cur)}</s>
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-cream-2">
                  {p.bonuses.map((b) => (
                    <li key={b} className="flex justify-between gap-3">
                      <span>{BONUSES[b].name}</span>
                      <s className="text-muted">{m(BONUSES[b].value)}</s>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 text-sm text-cream-2">
                <span className="text-green">●</span> Covered by {p.id === "presence" ? "the Love-It, On-Time and Yours-forever guarantees" : "every guarantee, including the Full-House Promise"}.
              </p>
              <p className="mt-2 text-sm text-muted">Or 2 payments of {money(installment(p, cur), cur)}</p>
              {full ? (
                <details className="mt-4 text-sm">
                  <summary className="link inline-flex min-h-11 items-center text-cream-2">How we worked out the {money(value, cur)}</summary>
                  <ul className="mt-2 space-y-1 text-cream-2">
                    {valueLines(p).map((l) => (
                      <li key={l.label} className="flex justify-between gap-3">
                        <span>{l.label}</span>
                        <span>{m(l.usd)}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
              <div className="mt-auto grid gap-2 pt-7">
                <Link href={bookHref("websites", p.id)} className={`btn ${p.featured ? "btn-solid" : "btn-cream"}`} data-track="nav-book" data-where={`package-${p.id}`}>
                  Choose {p.name} →
                </Link>
                <Link href={caseHref(p.example.slug, svc)} className="btn btn-ghost">
                  See one we built
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      {full ? (
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="display text-2xl">Add-ons</h3>
            <table className="mt-4 w-full text-sm">
              <caption className="sr-only">Add-ons and their prices</caption>
              <tbody>
                {Object.values(ADDONS)
                  .filter((a) => a.listed)
                  .map((a) => (
                    <tr key={a.label} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 text-left font-normal text-cream-2">
                        {a.label}
                      </th>
                      <td className="py-3 text-right font-semibold">
                        {m(a.price)}
                        {"monthly" in a ? ` + ${m(a.monthly, true)}/month` : ""}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <div>
            <h3 className="display text-2xl">Care plans</h3>
            <table className="mt-4 w-full text-sm">
              <caption className="sr-only">Care plans and their prices</caption>
              <tbody>
                {Object.values(CARE_PLANS).map((c) => (
                  <tr key={c.label} className="border-b border-line">
                    <th scope="row" className="py-3 pr-4 text-left font-normal text-cream-2">
                      <span className="font-semibold text-cream">{c.label}</span>
                      {c.detail ? <span className="block text-muted">{c.detail}</span> : null}
                    </th>
                    <td className="py-3 text-right font-semibold">{m(c.monthly, true)}/month</td>
                  </tr>
                ))}
                <tr className="border-b border-line">
                  <th scope="row" className="py-3 pr-4 text-left font-normal text-cream-2">
                    Changes without a plan
                  </th>
                  <td className="py-3 text-right font-semibold">{m(HOURLY_RATE, true)}/hour</td>
                </tr>
              </tbody>
            </table>
            <p className="body mt-6 text-sm">
              <strong className="text-cream">Apps, CRMs, ERPs & automations.</strong> {PRICING.custom}
            </p>
            <p className="body mt-3 text-sm">
              <strong className="text-cream">Paying.</strong> {PRICING.payment} {PRICING.noRefunds}
            </p>
          </div>
        </div>
      ) : null}
      <p className="mt-6 text-sm text-muted">{PRICING.note}</p>
    </div>
  );
}
