"use client";

import { useRef, useState } from "react";
import { PACKAGES } from "@/content/kb";
import { track } from "@/lib/analytics";

const CARD_FEES = 0.03;
const fmt = (v: number) => `US$${Math.round(v).toLocaleString("en-US")}`;

/** What the middlemen really cost, and how fast a store you own pays for itself. */
export function Calculator() {
  const [sales, setSales] = useState(8000);
  const [commission, setCommission] = useState(25);
  const [moved, setMoved] = useState(40);
  const used = useRef(false);
  const price = PACKAGES.find((p) => p.featured)!.price.USD;

  const yearlyLoss = sales * (commission / 100) * 12;
  const monthlySaved = sales * (moved / 100) * Math.max(0, commission / 100 - CARD_FEES);
  const yearlySaved = monthlySaved * 12;
  const payback = monthlySaved > 0 ? price / monthlySaved : Infinity;

  const onInput = (set: (v: number) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set(Number(e.target.value));
    if (!used.current) {
      used.current = true;
      track("calculator-used");
    }
  };

  return (
    <div className="card grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-8">
        <Slider id="c-sales" label="Monthly sales through apps and booking sites" value={fmt(sales)} min={500} max={50000} step={500} v={sales} onChange={onInput(setSales)} />
        <Slider id="c-comm" label="Their commission" value={`${commission}%`} min={5} max={35} step={1} v={commission} onChange={onInput(setCommission)} />
        <Slider id="c-moved" label="Share of those sales you move to your own site" value={`${moved}%`} min={5} max={100} step={5} v={moved} onChange={onInput(setMoved)} />
      </div>
      <dl className="grid grid-cols-2 gap-4 self-center" aria-live="polite">
        <Out label="The middlemen take, per year" value={fmt(yearlyLoss)} tone="text-accent" />
        <Out label="You keep, per year (after ~3% card fees)" value={fmt(yearlySaved)} tone="text-green" />
        <Out label={`Full House pays for itself in`} value={Number.isFinite(payback) ? `${payback < 1 ? "<1" : Math.ceil(payback)} month${Math.ceil(payback) === 1 || payback < 1 ? "" : "s"}` : "n/a"} />
        <Out label="Kept over 3 years" value={fmt(yearlySaved * 3)} />
      </dl>
    </div>
  );
}

function Slider(props: { id: string; label: string; value: string; min: number; max: number; step: number; v: number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={props.id} className="text-sm text-cream-2">
          {props.label}
        </label>
        <output htmlFor={props.id} className="display text-2xl">
          {props.value}
        </output>
      </div>
      <input id={props.id} type="range" min={props.min} max={props.max} step={props.step} value={props.v} onChange={props.onChange} />
    </div>
  );
}

function Out({ label, value, tone = "" }: { label: string; value: string; tone?: string }) {
  return (
    <div className="rounded-2xl border border-line p-5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className={`display mt-2 text-3xl ${tone}`}>{value}</dd>
    </div>
  );
}
