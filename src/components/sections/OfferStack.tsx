import type { Locale } from "@/lib/i18n";
import type { Service } from "@/content/services";
import { offers, offerTerms, offerUi } from "@/content/offers";
import { LeadButton } from "@/components/ui/LeadButton";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { Check, WhatsApp } from "@/components/ui/Icons";

/** Guarantee seal: a stamped badge, the one decorative flourish of the offer block. */
function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
      <path
        d="M60 4l9 8 12-3 5 11 12 2-1 12 9 8-6 11 6 11-9 8 1 12-12 2-5 11-12-3-9 8-9-8-12 3-5-11-12-2 1-12-9-8 6-11-6-11 9-8-1-12 12-2 5-11 12 3z"
        fill="#19e36b"
      />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#0a0f0c" strokeWidth="2.5" strokeDasharray="3 5" />
      <path d="M44 61l11 11 22-24" fill="none" stroke="#0a0f0c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * The offer block on each service page: named offer, promise, value stack, bonuses, guarantee and one CTA.
 * Prices and scarcity only render once Marvin sets them in offerTerms.
 */
export function OfferStack({
  service,
  locale,
  need,
  waMessage,
  whatsappLabel,
}: {
  service: Service;
  locale: Locale;
  need: string;
  waMessage: string;
  whatsappLabel: string;
}) {
  const o = offers[service.key][locale];
  const ui = offerUi[locale];
  const price = offerTerms.priceFrom[service.key];
  const slots = offerTerms.monthlySlots;

  return (
    <section id="oferta" className="on-dark relative isolate overflow-hidden bg-night py-24 text-white sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid-dark [mask-image:radial-gradient(ellipse_60%_60%_at_20%_10%,black,transparent_75%)]" />
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: the promise and the ask */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p data-reveal className="text-lg font-semibold text-brand">{ui.label}</p>
            <h2 data-reveal className="mt-3 text-balance text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
              {o.name}
            </h2>
            <p data-reveal className="mt-6 max-w-xl text-pretty text-xl leading-relaxed text-white/80">{o.promise}</p>

            <div data-reveal className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              {price ? (
                <p className="font-display text-3xl font-bold tracking-tight">
                  <span className="mr-2 text-base font-medium text-white/60">{ui.priceFrom}</span>
                  {price}
                </p>
              ) : (
                <p className="text-lg font-medium text-white">{ui.priceOnCall}</p>
              )}
              <p className="mt-2 flex items-center gap-2 text-[15px] text-brand">
                <Check className="size-4 shrink-0" />
                {ui.zeroRisk}
              </p>
              {slots ? <p className="mt-2 text-[15px] text-[#fbbf24]">{ui.slots(slots)}</p> : null}
            </div>

            <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
              <LeadButton location={`service-${service.key}-offer`} need={need} size="lg">
                {o.cta}
              </LeadButton>
              <WhatsAppLink
                location={`service-${service.key}-offer`}
                message={waMessage}
                className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-base font-medium tracking-tight text-white ring-1 ring-inset ring-white/25 transition-colors duration-300 hover:bg-white/10"
              >
                <WhatsApp className="size-5 text-[#25D366]" />
                {whatsappLabel}
              </WhatsAppLink>
            </div>
          </div>

          {/* Right: the stack */}
          <div className="space-y-5">
            <div data-reveal className="rounded-[1.75rem] bg-white p-7 text-ink sm:p-9">
              <h3 className="text-2xl font-bold tracking-tight">{ui.included}</h3>
              <ul className="mt-6 divide-y divide-line">
                {o.stack.map((s) => (
                  <li key={s.item} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand text-ink">
                      <Check className="size-4" />
                    </span>
                    <div>
                      <p className="text-lg font-semibold leading-snug">{s.item}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{s.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="grid gap-3 sm:grid-cols-3">
              {o.bonuses.map((b, i) => (
                <li key={b.item} data-reveal className="rounded-2xl bg-[#fff4d6] p-5 text-ink">
                  <p className="inline-flex rounded-full bg-[#fbbf24] px-2.5 py-0.5 text-[13px] font-bold">
                    {ui.bonus} {i + 1}
                  </p>
                  <p className="mt-3 font-semibold leading-snug">{b.item}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5b4a1e]">{b.detail}</p>
                </li>
              ))}
            </ul>

            <div data-reveal className="flex items-center gap-5 rounded-[1.75rem] border border-brand/30 bg-brand/[0.08] p-6 sm:p-7">
              <Seal className="size-20 shrink-0 sm:size-24" />
              <div>
                <p className="text-sm font-semibold text-brand">{ui.guaranteeLabel}</p>
                <p className="mt-1 text-xl font-bold tracking-tight">{o.guarantee.title}</p>
                <p className="mt-1.5 leading-relaxed text-white/75">{o.guarantee.body}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
