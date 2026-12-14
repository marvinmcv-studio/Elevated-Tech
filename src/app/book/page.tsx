import type { Metadata } from "next";
import { CATEGORIES, HOURS, MEETING_TYPES, waLink } from "@/content/kb";
import { BookingForm } from "@/components/BookingForm";
import { Kicker, WhatsAppIcon } from "@/components/ui";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Book a free 20-minute call",
  description: "No pitch deck, no pressure. Leave with where you're losing customers, what we'd build first, and a fixed price and launch date in writing within 48 hours.",
  alternates: { canonical: "/book/" },
};

export default function BookPage() {
  return (
    <section className="pb-20 pt-10 md:pt-14">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Book a call", path: "/book/" }]} />
          <h1 className="display h1 mt-8 !text-[clamp(2.6rem,6vw,5rem)]">
            Book a free <em>20-minute call.</em>
          </h1>
          <p className="lead mt-6">No pitch deck. No pressure. We look at your business together and you leave with:</p>
          <ol className="mt-6 space-y-4">
            {[
              ["Where you're losing customers", "right now, and roughly what it costs you."],
              ["What we'd build first", "to fix it."],
              ["A fixed price and a launch date,", "in writing, within 48 hours."],
            ].map(([b, r], i) => (
              <li key={b} className="flex gap-4">
                <span className="display text-2xl text-accent">{i + 1}</span>
                <p className="body pt-1">
                  <strong className="text-cream">{b}</strong> {r}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-cream">Even if we never work together, you keep the plan.</p>
          <div className="mt-8 border-t border-line pt-6">
            <Kicker live={false} color="var(--color-green)">
              Rather just text?
            </Kicker>
            <a href={waLink()} className="btn btn-ghost mt-4" target="_blank" rel="noopener" data-track="whatsapp-click" data-where="book">
              <WhatsAppIcon /> WhatsApp us
            </a>
            <p className="mt-4 text-sm text-muted">Calls: {HOURS.label}. Times below are shown in your time zone.</p>
          </div>
        </div>
        <BookingForm meetings={MEETING_TYPES.map((m) => ({ ...m }))} needs={[...CATEGORIES.map((c) => ({ id: c.id, label: c.tab })), { id: "unsure", label: "Not sure yet" }]} />
      </div>
    </section>
  );
}
