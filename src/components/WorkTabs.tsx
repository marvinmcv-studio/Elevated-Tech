"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Accessible tabs (arrow keys, Home, End). All panels are server-rendered; without JS they all show.
 */
export function WorkTabs({ tabs, panels }: { tabs: { id: string; label: string; count: number }[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const [js, setJs] = useState(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => setJs(true), []);

  const go = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Pick what you need" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" hidden={!js}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(i + 1);
              else if (e.key === "ArrowLeft") go(i - 1);
              else if (e.key === "Home") go(0);
              else if (e.key === "End") go(tabs.length - 1);
              else return;
              e.preventDefault();
            }}
            className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition ${
              active === i ? "border-cream bg-cream text-ink" : "border-line text-cream-2 hover:border-cream/50"
            }`}
          >
            {t.label}
            <sup className="ml-1 font-mono text-[0.65rem] opacity-70">{t.count}</sup>
          </button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div
          key={tabs[i].id}
          role={js ? "tabpanel" : undefined}
          id={`panel-${tabs[i].id}`}
          aria-labelledby={js ? `tab-${tabs[i].id}` : undefined}
          hidden={js && active !== i}
          className="mt-8"
        >
          {p}
        </div>
      ))}
    </div>
  );
}
