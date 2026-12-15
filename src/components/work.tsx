import Link from "next/link";
import { PROJECTS, bookHref, caseHref, type Category } from "@/content/kb";
import { Shot, Kicker } from "./ui";

/** Card: screenshot, sector, name, one-line result. Links to the case study on the service page. */
export function ProjectCard({ slug, service, eager = false }: { slug: string; service?: Category; eager?: boolean }) {
  const p = PROJECTS[slug];
  if (!p) return null;
  return (
    <Link href={caseHref(slug, service)} className="group block" data-reveal>
      <Shot slug={slug} project={p} size="xs" eager={eager} className="transition duration-500 group-hover:-translate-y-1 group-hover:border-cream/30" />
      <p className="mono mt-4 text-muted">{p.sector}</p>
      <h3 className="display mt-1 text-xl group-hover:text-accent">{p.name}</h3>
      <p className="body mt-1 text-sm">{p.result}</p>
    </Link>
  );
}

/** Full-width case study block: Before / After / Steps / Result. */
export function CaseStudy({ slug, index, service }: { slug: string; index: number; service: Category }) {
  const p = PROJECTS[slug];
  if (!p) return null;
  const flip = index % 2 === 1;
  return (
    <article id={slug} className="scroll-mt-24 border-t border-line py-14 md:py-20" aria-labelledby={`${slug}-name`}>
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={`lg:sticky lg:top-24 ${flip ? "lg:order-2" : ""}`} data-reveal>
          <a href={p.url} target="_blank" rel="noopener" aria-label={`Open the live ${p.name} site`}>
            <Shot slug={slug} project={p} />
          </a>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a href={p.url} target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center">
              Visit live site ↗
            </a>
            {p.caseStudy ? (
              <a href={p.caseStudy} className="link inline-flex min-h-11 items-center">
                Full case study →
              </a>
            ) : null}
          </div>
        </div>
        <div className={flip ? "lg:order-1" : ""} data-reveal>
          <p className="mono text-muted">
            {String(index + 1).padStart(2, "0")} · {p.sector}
          </p>
          <h3 id={`${slug}-name`} className="display h3 mt-2">
            {p.name}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="What we built">
            {p.tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <dl className="mt-8 space-y-7">
            <div>
              <dt>
                <Kicker live={false} color="var(--color-accent)">
                  Before: the problem
                </Kicker>
              </dt>
              <dd className="body mt-2">{p.problem}</dd>
            </div>
            <div>
              <dt>
                <Kicker live={false} color="var(--color-green)">
                  After: how we fixed it
                </Kicker>
              </dt>
              <dd className="body mt-2">{p.fix}</dd>
            </div>
            <div>
              <dt>
                <Kicker live={false} color="var(--color-orange)">
                  The steps
                </Kicker>
              </dt>
              <dd className="mt-3">
                <ol className="space-y-2">
                  {p.steps.map((s, i) => (
                    <li key={s} className="flex gap-3 text-cream-2">
                      <span className="mono mt-1 text-orange">{String(i + 1).padStart(2, "0")}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </dd>
            </div>
          </dl>
          <div className="mt-8 rounded-2xl border-l-4 border-accent bg-ink-2 p-5">
            <p className="mono text-accent">Result</p>
            <p className="display mt-1 text-xl leading-snug">{p.result}</p>
          </div>
          <Link href={bookHref(service.id, slug)} className="btn btn-solid mt-8" data-track="case-book" data-slug={slug}>
            We want one like this →
          </Link>
        </div>
      </div>
    </article>
  );
}
