import Link from "next/link";
import { CATEGORIES, STUDIO, waLink } from "@/content/kb";
import { WhatsAppIcon } from "./ui";
import { NavMenus } from "./NavMenus";

export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`display text-xl tracking-tight ${className}`} aria-label={`${STUDIO.name}, home`}>
      Elevated<span className="em"> Tech</span>
    </Link>
  );
}

export function Nav() {
  const services = CATEGORIES.map((c) => ({ href: c.path, label: c.tab, outcome: c.outcome }));
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur-md">
      <nav className="wrap flex h-16 items-center gap-2 sm:gap-6" aria-label="Main">
        <Brand />
        <NavMenus services={services} whatsapp={waLink()} />
        <div className="ml-auto flex items-center gap-2 max-lg:order-1">
          <a href={waLink()} className="btn btn-ghost btn-sm hidden md:inline-flex" data-track="whatsapp-click" data-where="nav" target="_blank" rel="noopener">
            <WhatsAppIcon /> WhatsApp
          </a>
          <Link href="/book/" className="btn btn-solid btn-sm hidden sm:inline-flex" data-track="nav-book" data-magnetic>
            Book a call
          </Link>
        </div>
      </nav>
    </header>
  );
}
