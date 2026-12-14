import type { Metadata } from "next";
import { COPY } from "@/content/kb";
import { Kicker, Title } from "@/components/ui";
import { Comparison, Faq, GuaranteeCards, ProcessSteps } from "@/components/offer";
import { Pricing } from "@/components/Pricing";
import { Calculator } from "@/components/Calculator";
import { CtaBand } from "@/components/CtaBand";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd, faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "How it works & pricing",
  description: "Five steps from a free 20-minute call to launch day. One fixed price agreed before we start: Presence US$2,900, Full House US$5,900, Flagship US$11,900. Guarantees in writing.",
  alternates: { canonical: "/process/" },
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={faqJsonLd()} />
      <section className="pb-12 pt-10 md:pt-14">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "How it works", path: "/process/" }]} />
          <h1 className="display h1 mt-8 max-w-5xl">
            No jargon. No hourly surprises. <em>Here&apos;s exactly how it goes.</em>
          </h1>
          <p className="lead mt-7 max-w-3xl">
            Most agencies make the process feel complicated so the price feels justified. Ours is five steps. You&apos;ll always know what&apos;s happening, what it costs and what we need from you.
          </p>
        </div>
      </section>

      <section className="section-sm" aria-label="The five steps">
        <div className="wrap">
          <ProcessSteps />
        </div>
      </section>

      <section className="section-sm bg-ink-2" aria-labelledby="truths">
        <div className="wrap">
          <Kicker>Before you hire anyone</Kicker>
          <Title id="truths" text="Three things" em="nobody tells you." className="h2 mt-5" />
          <ol className="mt-12 grid gap-4 md:grid-cols-3">
            {COPY.truths.map((t, i) => (
              <li key={t.t} className="card p-7" data-reveal style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <span className="mono text-accent">0{i + 1}</span>
                <h3 className="display mt-3 text-2xl">{t.t}</h3>
                <p className="body mt-3">{t.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-sm" aria-labelledby="problem">
        <div className="wrap">
          <Kicker>The problem</Kicker>
          <Title id="problem" text="Every day, your website" em="wins customers or loses them." className="h2 mt-5" />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {COPY.pains.map((p) => (
              <li key={p.n} className="border-t border-line pt-6" data-reveal>
                <p className="display text-6xl text-accent">{p.n}</p>
                <h3 className="mt-3 text-lg font-semibold">{p.t}</h3>
                <p className="body mt-2">{p.d}</p>
              </li>
            ))}
          </ul>
          <p className="display mt-12 text-2xl">{COPY.painsFooter}</p>
        </div>
      </section>

      <section id="pricing" className="section-sm scroll-mt-20 bg-ink-2" aria-labelledby="pricing-title">
        <div className="wrap">
          <Kicker color="var(--color-green)">Pricing</Kicker>
          <Title id="pricing-title" text="One fixed price." em="Agreed before we start." className="h2 mt-5" />
          <div className="mt-12">
            <Pricing full />
          </div>
        </div>
      </section>

      <section className="section-sm" aria-labelledby="compare">
        <div className="wrap">
          <Kicker>Compare</Kicker>
          <Title id="compare" text="Every way to get a website that sells," em="side by side." className="h2 mt-5" />
          <div className="mt-10">
            <Comparison />
          </div>
        </div>
      </section>

      <section className="section-sm bg-ink-2" aria-labelledby="calc">
        <div className="wrap">
          <Kicker color="var(--color-orange)">Calculator</Kicker>
          <Title id="calc" text="What are the middlemen" em="really costing you?" className="h2 mt-5" />
          <p className="lead mt-5 max-w-2xl">Move the sliders to your numbers. Nothing is sent anywhere.</p>
          <div className="mt-10">
            <Calculator />
          </div>
        </div>
      </section>

      <section id="guarantees" className="section-sm scroll-mt-20" aria-labelledby="g-title">
        <div className="wrap">
          <Kicker color="var(--color-green)">The risk is on us</Kicker>
          <Title id="g-title" text="If it doesn't work," em="we fix it free." className="h2 mt-5" />
          <div className="mt-12">
            <GuaranteeCards />
          </div>
        </div>
      </section>

      <section id="faq" className="section-sm scroll-mt-20" aria-labelledby="faq-title">
        <div className="wrap">
          <Kicker>FAQ</Kicker>
          <Title id="faq-title" text="Straight" em="answers." className="h2 mt-5" />
          <div className="mt-10">
            <Faq />
          </div>
        </div>
      </section>

      <CtaBand title="Ready when you are." em="Twenty minutes is all it takes." />
    </>
  );
}
