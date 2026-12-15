import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES, PROJECT_COUNT } from "@/content/kb";
import { Kicker, Title, hasShot } from "@/components/ui";
import { ProjectCard } from "@/components/work";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "All work",
  description: `${PROJECT_COUNT} live projects: websites, stores, AI receptionists, apps and systems. Each with what was broken, what we built and how.`,
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <section className="pb-8 pt-10 md:pt-14">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Work", path: "/work/" }]} />
          <Title as="h1" text="Pick your problem." em="See how we solved it." className="h1 mt-8 max-w-5xl" />
          <p className="lead mt-7 max-w-3xl">Every project below is live. Open it on your phone. Then read what was broken, what we built and how, step by step.</p>
        </div>
      </section>
      {CATEGORIES.map((c) => (
        <section key={c.id} className="section-sm border-t border-line" aria-labelledby={`h-${c.id}`}>
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Kicker>{c.outcome}</Kicker>
                <Title id={`h-${c.id}`} text={c.title} em={c.em} className="h3 mt-4 max-w-3xl !text-[clamp(1.8rem,3.6vw,3.2rem)]" />
              </div>
              <Link href={c.path} className="btn btn-ghost">
                See all {c.projects.length} →
              </Link>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[...c.projects]
                .sort((a, b) => Number(hasShot(b)) - Number(hasShot(a)))
                .slice(0, 3)
                .map((s) => (
                  <ProjectCard key={s} slug={s} service={c} />
                ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand title="Seen enough?" em="Let's build yours." />
    </>
  );
}
