import { PROJECTS } from "@/content/kb";
import { hasShot } from "./ui";

/** Columns of screenshots scrolling at different speeds. Decorative; every project is linked elsewhere. */
export function ProjectWall() {
  const slugs = Object.keys(PROJECTS).filter(hasShot);
  const cols = [0, 1, 2, 3].map((c) => slugs.filter((_, i) => i % 4 === c));
  const speeds = ["70s", "55s", "80s", "62s"];
  return (
    <div className="relative h-[34rem] overflow-hidden md:h-[44rem]" aria-hidden="true">
      <div className="grid h-full grid-cols-2 gap-4 md:grid-cols-4">
        {cols.map((col, c) => (
          <div key={c} className={`wall-col flex flex-col gap-4 ${c % 2 ? "reverse" : ""} ${c > 1 ? "hidden md:flex" : ""}`} style={{ "--wall-speed": speeds[c] } as React.CSSProperties}>
            {[...col, ...col].map((s, i) => (
              <img key={`${s}-${i}`} src={`/assets/work/${s}-xs.webp`} alt="" width={480} height={300} loading="lazy" decoding="async" className="w-full rounded-xl border border-line" />
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--color-ink),transparent_20%,transparent_80%,var(--color-ink))]" />
    </div>
  );
}
