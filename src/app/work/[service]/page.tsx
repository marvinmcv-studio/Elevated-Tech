import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, bookHref, categoryById } from "@/content/kb";
import { Kicker, Title } from "@/components/ui";
import { CaseStudy } from "@/components/work";
import { ProcessSteps } from "@/components/offer";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => CATEGORIES.map((c) => ({ service: c.id }));

type Props = { params: Promise<{ service: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = categoryById((await params).service);
  if (!c) return {};
  const title = `${c.title} ${c.em}`;
  const description = `${c.outcome} ${c.price}, ${c.time.toLowerCase()}. ${c.projects.length} live projects, each with the problem, the fix and the steps.`;
  return { title, description, alternates: { canonical: c.path }, openGraph: { title, description, url: c.path } };
}

export default async function ServicePage({ params }: Props) {
  const c = categoryById((await params).service);
  if (!c) notFound();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work/" },
    { name: c.tab, path: c.path },
  ];
  const question = `How much would ${c.title.toLowerCase()} cost for my business?`;

  return (
    <>
      <JsonLd data={serviceJsonLd(c)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section className="pb-12 pt-10 md:pt-14">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <Title as="h1" text={c.title} em={c.em} className="h1 mt-8 max-w-5xl" />
          <p className="lead mt-7 max-w-3xl">{c.pitch}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={bookHref(c.id)} className="btn btn-solid" data-track="hero-book" data-where={c.id} data-magnetic>
              Book a free call →
            </Link>
            <a href={`https://wa.me/59177165787?text=${encodeURIComponent(question)}`} data-rx={question} className="btn btn-ghost">
              Ask our AI the price
            </a>
          </div>

          <dl className="mt-14 grid border-y border-line md:grid-cols-3">
            {[
              ["The outcome", c.outcome],
              ["Investment", c.price],
              ["Timeline", c.time],
            ].map(([k, v], i) => (
              <div key={k} className={`flex flex-col py-6 md:px-8 md:first:pl-0 ${i ? "border-t border-line md:border-l md:border-t-0" : ""}`}>
                <dt className="mono text-muted">{k}</dt>
                <dd className="display mt-2 text-2xl">{v}</dd>
              </div>
            ))}
          </dl>

          <nav aria-label="Services" className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((s) => (
              <Link
                key={s.id}
                href={s.path}
                aria-current={s.id === c.id ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-semibold ${s.id === c.id ? "border-cream bg-cream text-ink" : "border-line text-cream-2 hover:border-cream/50"}`}
              >
                {s.tab}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="section-sm bg-ink-2" aria-label="Who it's for and what you get">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div data-reveal>
            <Kicker>Who it&apos;s for</Kicker>
            <p className="display mt-5 text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight">{c.for}</p>
          </div>
          <div data-reveal>
            <Kicker color="var(--color-green)">What you get</Kicker>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {c.gets.map((g) => (
                <li key={g} className="flex gap-3 py-3.5">
                  <span className="text-green" aria-hidden="true">
                    ✓
                  </span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-sm" aria-labelledby="cases">
        <div className="wrap">
          <Kicker color="var(--color-green)">{c.projects.length} live projects</Kicker>
          <h2 id="cases" className="display h2 mt-5">
            The problem. <em>The fix.</em> The steps.
          </h2>
          <div className="mt-10">
            {c.projects.map((slug, i) => (
              <CaseStudy key={slug} slug={slug} index={i} service={c} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm bg-ink-2" aria-labelledby="yours">
        <div className="wrap">
          <Kicker>How we&apos;d do yours</Kicker>
          <Title id="yours" text="Five steps." em="No surprises." className="h2 mt-5" />
          <div className="mt-10">
            <ProcessSteps compact />
          </div>
        </div>
      </section>

      <CtaBand title={`Want ${c.tab.toLowerCase()}`} em="like these?" />
    </>
  );
}
