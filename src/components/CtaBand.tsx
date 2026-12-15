import Link from "next/link";
import { COPY, STUDIO, waLink } from "@/content/kb";
import { Kicker, WhatsAppIcon } from "./ui";

/** The one CTA every page ends in. */
export function CtaBand({ title = "Let's build something", em = "that pays for itself." }: { title?: string; em?: string }) {
  return (
    <section className="section-sm" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[28px] bg-accent px-6 py-16 text-ink sm:px-14 sm:py-24" data-reveal>
          <Kicker className="!text-ink" color="#0e0d0d">
            {STUDIO.slots} new projects a month
          </Kicker>
          <h2 id="cta-title" className="display h2 mt-6 max-w-4xl">
            {title} <em className="!text-ink">{em}</em>
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">{COPY.ctaSub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/book/" className="btn bg-ink text-cream hover:bg-ink-3" data-magnetic>
              Book a free call →
            </Link>
            <a href={waLink()} className="btn border border-ink/40 hover:border-ink" target="_blank" rel="noopener" data-track="whatsapp-click" data-where="cta">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </div>
          <p className="mono mt-8 text-ink/70">{COPY.ctaFine}</p>
        </div>
      </div>
    </section>
  );
}
