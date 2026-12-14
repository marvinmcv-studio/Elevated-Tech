import { FAQ, GUARANTEES, PROCESS, COPY } from "@/content/kb";

/** Five steps as sticky stacking cards. */
export function ProcessSteps({ compact = false }: { compact?: boolean }) {
  return (
    <ol className="relative">
      {PROCESS.map((s, i) => (
        <li
          key={s.n}
          className={`card mb-4 grid gap-4 p-6 sm:p-9 md:grid-cols-[auto_1fr_auto] md:gap-10 ${compact ? "" : "md:sticky"}`}
          style={compact ? undefined : { top: `${88 + i * 18}px` }}
          data-reveal
        >
          <span className="display text-5xl text-accent md:text-7xl" aria-hidden="true">
            {s.n}
          </span>
          <div>
            <h3 className="display text-2xl md:text-3xl">{s.t}</h3>
            <p className="body mt-2 max-w-2xl">{s.d}</p>
            <p className="mt-4 text-cream">
              <strong className="font-semibold text-orange">Your part:</strong> {s.you}
            </p>
          </div>
          <p className="mono self-start rounded-full border border-line px-3 py-1.5 text-cream-2">{s.time}</p>
        </li>
      ))}
    </ol>
  );
}

export function GuaranteeCards() {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {GUARANTEES.map((g, i) => (
        <li key={g.t} className="card p-7" data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
          <span className="display text-3xl text-green" aria-hidden="true">
            ✓
          </span>
          <h3 className="display mt-3 text-2xl">{g.t}</h3>
          <p className="body mt-3">{g.d}</p>
        </li>
      ))}
    </ul>
  );
}

export function Faq() {
  return (
    <div className="divide-y divide-line border-y border-line">
      {FAQ.map((f) => (
        <details key={f.q} className="group py-2">
          <summary className="flex min-h-14 items-center justify-between gap-6 py-3 text-lg font-semibold md:text-xl">
            {f.q}
            <span className="faq-plus text-2xl text-accent transition" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="body max-w-3xl pb-5">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Comparison() {
  const { cols, rows, note } = COPY.comparison;
  return (
    <div>
      <div className="overflow-x-auto rounded-[18px] border border-line">
        <table className="w-full min-w-[720px] text-left text-sm">
          <caption className="sr-only">Every way to get a website that sells, compared</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="p-4">
                <span className="sr-only">Compare</span>
              </th>
              {cols.map((c, i) => (
                <th key={c} scope="col" className={`p-4 font-semibold ${i === cols.length - 1 ? "bg-accent text-ink" : "text-cream-2"}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, ...cells]) => (
              <tr key={label} className="border-b border-line last:border-0">
                <th scope="row" className="mono p-4 text-muted">
                  {label}
                </th>
                {cells.map((c, i) => (
                  <td key={i} className={`p-4 ${i === cells.length - 1 ? "bg-accent/10 font-semibold text-cream" : "text-cream-2"}`}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">{note}</p>
    </div>
  );
}
