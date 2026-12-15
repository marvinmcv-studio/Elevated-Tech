import Link from "next/link";
import { CATEGORIES, CONTACT, STUDIO, waLink } from "@/content/kb";
import { Brand } from "./Nav";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-line pb-24 pt-16 lg:pb-10">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Brand className="text-2xl" />
            <p className="body mt-4 max-w-sm">{STUDIO.oneLiner}</p>
            <p className="mt-4 text-sm text-muted">
              {STUDIO.name} is {STUDIO.team.slice(0, -1).join(", ")} and {STUDIO.team.at(-1)}, founded by {STUDIO.founder}.
            </p>
          </div>
          <FooterCol title="Work" links={[{ href: "/work/", label: "All work" }, ...CATEGORIES.map((c) => ({ href: c.path, label: c.tab }))]} />
          <FooterCol
            title="Studio"
            links={[
              { href: "/process/", label: "How it works" },
              { href: "/process/#pricing", label: "Pricing" },
              { href: "/process/#guarantees", label: "Guarantees" },
              { href: "/process/#faq", label: "FAQ" },
            ]}
          />
          <FooterCol
            title="Talk"
            links={[
              { href: "/book/", label: "Book a free call" },
              { href: waLink(), label: `WhatsApp ${CONTACT.whatsappDisplay}`, external: true },
              { href: `mailto:${CONTACT.email}`, label: CONTACT.email, external: true },
            ]}
          />
        </div>
        <p className="display outline-text mt-16 select-none overflow-hidden whitespace-nowrap text-[clamp(2.6rem,13.4vw,12.6rem)] leading-[0.9]" aria-hidden="true">
          Elevated Tech
        </p>
        <p className="mt-8 text-sm text-muted">
          © {new Date().getFullYear()} {STUDIO.name}. Built in {STUDIO.city}, for businesses everywhere.
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string; external?: boolean }[] }) {
  return (
    <div>
      <h2 className="mono text-muted">{title}</h2>
      <ul className="mt-4 space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            {l.external ? (
              <a href={l.href} className="inline-flex min-h-9 items-center break-all hover:text-accent" target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener" data-track={l.href.includes("wa.me") ? "whatsapp-click" : undefined} data-where="footer">
                {l.label}
              </a>
            ) : (
              <Link href={l.href} className="inline-flex min-h-9 items-center hover:text-accent">
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
