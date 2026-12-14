import Link from "next/link";
import type { Metadata } from "next";
import { AI_COUNT, ASSISTANTS, CATEGORIES, COPY, PACKAGES, PROJECT_COUNT, PROJECTS, STUDIO, caseHref } from "@/content/kb";
import { money } from "@/lib/pricing";
import { Kicker, Title, hasShot } from "@/components/ui";
import { ProjectCard } from "@/components/work";
import { WorkTabs } from "@/components/WorkTabs";
import { RotatingWords } from "@/components/RotatingWords";
import { ChatDemo } from "@/components/ChatDemo";
import { ProjectWall } from "@/components/ProjectWall";
import { GuaranteeCards, ProcessSteps } from "@/components/offer";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd, orgJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `${STUDIO.name}: websites, stores, apps and AI that pay for themselves` },
  description: `We build websites, online stores, AI receptionists, apps and CRMs that answer customers in seconds, book them and take their money. ${PROJECT_COUNT} live projects. Book a free 20-minute call.`,
  alternates: { canonical: "/" },
};

export default function Home() {
  const words = COPY.heroWords;
  return (
    <>
      <JsonLd data={orgJsonLd()} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Kicker color="var(--color-green)">Taking {STUDIO.slots} new projects this month</Kicker>
              <p className="kicker">Santa Cruz → clients worldwide</p>
            </div>
            <h1 className="display mt-7 text-[clamp(2.1rem,6vw,5.4rem)]">
              <span className="sr-only">
                {STUDIO.name} builds websites, online stores, AI automations, chatbots, AI receptionists, mobile apps, CRMs, ERPs and booking systems that sell, convert, book, scale and get paid.
              </span>
              <span aria-hidden="true">
                {STUDIO.name} builds <RotatingWords words={words.what} className="!grid text-orange" /> that <RotatingWords words={words.does} interval={2200} offset={1100} className="em" />
              </span>
            </h1>
            <p className="lead mt-7 max-w-2xl">
              Most websites cost you money. Slow pages, unanswered messages, carts nobody finishes. We build the kind that pays for itself: it answers customers in seconds, books them and takes their money, even at 3 a.m.{" "}
              <strong className="text-cream">{PROJECT_COUNT} live projects.</strong>
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/book/" className="btn btn-solid" data-track="hero-book" data-magnetic>
                Book a free 20-min call →
              </Link>
              <Link href="#work" className="btn btn-ghost">
                See the work
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <Proof n={String(PROJECT_COUNT)} label="live projects" />
              <Proof n={String(AI_COUNT)} label="AI assistants shipped" />
              <Proof n="2–5" label="weeks to launch" />
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-[440px]">
            <div className="absolute inset-[8%] rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />
            <img src="/robot/el-camba-1.webp" alt="El-IAs, our robot mascot and AI receptionist, wearing a headset" width={1000} height={1000} fetchPriority="high" className="relative w-full" />
            {COPY.heroChips.map((c, i) => (
              <p
                key={c}
                className={`float card absolute flex items-center gap-2 px-3.5 py-2 text-xs font-semibold shadow-xl sm:text-sm ${["left-0 top-[12%]", "right-0 top-[44%]", "bottom-[8%] left-[6%]"][i]}`}
                style={{ "--d": `${i * -2}s` } as React.CSSProperties}
                aria-hidden="true"
              >
                <span className="dot" style={{ "--dot": i === 1 ? "var(--color-green)" : i === 0 ? "var(--color-orange)" : "var(--color-accent)" } as React.CSSProperties} />
                {c}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Marquee */}
      <div className="overflow-hidden border-y border-line py-5" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {["Websites", "Online stores", "AI receptionists", "Chatbots", "Mobile apps", "CRMs", "ERPs", "Booking systems", "Automations"].map((w, i) => (
                <span key={w} className={`display px-6 text-3xl md:text-5xl ${i % 2 ? "em" : ""}`}>
                  {w}
                  <span className="pl-12 text-line">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Manifesto */}
      <section className="section" aria-labelledby="deal">
        <div className="wrap">
          <Kicker>Here&apos;s the deal</Kicker>
          <h2 id="deal" className="sr-only">
            Here&apos;s the deal
          </h2>
          <p className="display mt-8 max-w-5xl text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.08]" data-words>
            {COPY.manifesto.split(" ").map((w, i) => (
              <span key={i} className="w">
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* 4. Stats */}
      <section className="border-y border-line" aria-label="In numbers">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          <Stat n={PROJECT_COUNT} label="live websites & apps" />
          <Stat n={AI_COUNT} label="AI assistants answering right now" />
          <Stat n={20} suffix="+" label="industries" />
          <Stat n={0} suffix="%" label="commission on your sales" />
        </dl>
      </section>

      {/* 5. Work tabs */}
      <section id="work" className="cv section scroll-mt-16" aria-labelledby="work-title">
        <div className="wrap">
          <Kicker>Selected work · pick what you need</Kicker>
          <Title id="work-title" text="Proof," em="not promises." className="h2 mt-5" />
          <div className="mt-10">
            <WorkTabs
              tabs={CATEGORIES.map((c) => ({ id: c.id, label: c.tab, count: c.projects.length }))}
              panels={CATEGORIES.map((c) => (
                <div key={c.id}>
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <p className="body max-w-2xl">{c.pitch}</p>
                    <Link href={c.path} className="link font-semibold">
                      See every one, with the problem and the fix →
                    </Link>
                  </div>
                  <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {[...c.projects]
                      .sort((a, b) => Number(hasShot(b)) - Number(hasShot(a)))
                      .slice(0, 4)
                      .map((s) => (
                        <ProjectCard key={s} slug={s} service={c} />
                      ))}
                  </div>
                </div>
              ))}
            />
          </div>
        </div>
      </section>

      {/* 6. Services list */}
      <section className="cv section bg-ink-2" aria-labelledby="svc-title">
        <div className="wrap">
          <Kicker>What we build</Kicker>
          <Title id="svc-title" text="Five ways to" em="make more money." className="h2 mt-5" />
          <ul className="mt-12 border-t border-line">
            {CATEGORIES.map((c, i) => {
              const thumb = c.projects.find(hasShot);
              return (
                <li key={c.id}>
                  <Link href={c.path} className="svc-row group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-7 md:grid-cols-[4rem_1.3fr_1fr_auto_auto] md:gap-8">
                    <span className="mono text-muted">0{i + 1}</span>
                    <span className="display text-2xl group-hover:text-accent md:text-4xl">{c.tab}</span>
                    <span className="col-span-3 text-cream-2 md:col-span-1">{c.outcome}</span>
                    <span className="mono hidden text-cream md:block">{c.price}</span>
                    <span className="col-start-3 row-start-1 text-2xl transition group-hover:rotate-45 md:col-start-auto md:row-start-auto" aria-hidden="true">
                      ↗
                    </span>
                    {thumb ? (
                      <img src={`/assets/work/${thumb}-xs.webp`} alt="" width={480} height={300} loading="lazy" className="svc-thumb pointer-events-none absolute right-24 top-1/2 z-10 hidden w-64 rounded-xl border border-line shadow-2xl lg:block" />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 7. The AI part */}
      <section className="cv section" aria-labelledby="ai-title">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Kicker color="var(--color-green)">The AI part</Kicker>
            <Title id="ai-title" text="Your best employee" em="never sleeps." className="h2 mt-5" />
            <p className="lead mt-6">
              It&apos;s 3 a.m. You&apos;re asleep. Your AI receptionist just answered a price question, booked a table and sent a warm lead to your WhatsApp. It knows your prices, stock and hours, answers in your customer&apos;s language, and hands the conversation to you the moment it should.
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {ASSISTANTS.filter((a) => !/assistant|finder|coach/.test(a.name)).map((a) => (
                <li key={a.name}>
                  <Link href={caseHref(a.project)} className="group grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <span className="font-semibold text-green group-hover:text-cream">{a.name}</span>
                    <span className="text-sm text-cream-2">
                      {a.does} <span className="text-muted">· {PROJECTS[a.project].name}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work/ai/" className="btn btn-solid">
                See the AI receptionists →
              </Link>
              <a href="https://wa.me/59177165787" data-rx="" className="btn btn-ghost">
                Try ours now
              </a>
            </div>
          </div>
          <ChatDemo />
        </div>
      </section>

      {/* 8. Process */}
      <section className="cv section bg-ink-2" aria-labelledby="process-title">
        <div className="wrap">
          <Kicker>How it works</Kicker>
          <Title id="process-title" text="From first call" em="to launch day." className="h2 mt-5" />
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* 9. Offer */}
      <section className="cv section" aria-labelledby="offer-title">
        <div className="wrap">
          <Kicker color="var(--color-green)">The risk is on us</Kicker>
          <Title id="offer-title" text="If it doesn't work," em="we fix it free." className="h2 mt-5" />
          <div className="mt-12">
            <GuaranteeCards />
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PACKAGES.map((p) => (
              <li key={p.id} className={`rounded-[18px] border p-6 ${p.featured ? "border-accent" : "border-line"}`} data-reveal>
                <p className="mono text-muted">{p.weeks}</p>
                <h3 className="display mt-2 text-2xl">{p.name}</h3>
                <p className="mt-1 text-sm text-cream-2">{p.promise}</p>
                <p className="display mt-4 text-3xl">{money(p.price.USD)}</p>
              </li>
            ))}
            <li className="rounded-[18px] border border-dashed border-line p-6" data-reveal>
              <p className="mono text-muted">20-min call</p>
              <h3 className="display mt-2 text-2xl">Apps, CRMs & ERPs</h3>
              <p className="mt-1 text-sm text-cream-2">Built around your team and your customers.</p>
              <p className="display mt-4 text-3xl">Fixed quote</p>
            </li>
          </ul>
          <Link href="/process/#pricing" className="link mt-8 inline-flex min-h-11 items-center font-semibold">
            Full pricing →
          </Link>
        </div>
      </section>

      {/* 10. Project wall */}
      <section className="cv section-sm overflow-hidden" aria-labelledby="wall-title">
        <div className="wrap">
          <Title id="wall-title" text={`${PROJECT_COUNT} projects.`} em="One standard." className="h2" />
          <div className="mt-10">
            <ProjectWall />
          </div>
          <Link href="/work/" className="btn btn-ghost mt-8">
            See every project →
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function Proof({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <dt className="sr-only">{label}</dt>
      <dd className="display text-3xl">
        {n} <span className="font-sans text-sm font-normal text-muted">{label}</span>
      </dd>
    </div>
  );
}

function Stat({ n, suffix = "", label }: { n: number; suffix?: string; label: string }) {
  return (
    <div className="flex flex-col border-line py-10 pr-4 odd:border-r lg:border-r lg:pl-8 lg:first:pl-0 lg:last:border-r-0 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 max-lg:[&:nth-child(even)]:pl-6">
      <dt className="order-2 mt-2 text-sm text-cream-2">{label}</dt>
      <dd className="display order-1 text-5xl md:text-6xl">
        <span data-count={n}>{n}</span>
        {suffix}
      </dd>
    </div>
  );
}
