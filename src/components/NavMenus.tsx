"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "./ui";

type Item = { href: string; label: string; outcome: string };

/**
 * Desktop "Work" dropdown and the mobile sheet menu. Both are <details> elements, so they
 * open and close without JavaScript too; JS adds outside-click / Escape closing.
 */
export function NavMenus({ services, whatsapp }: { services: Item[]; whatsapp: string }) {
  const pathname = usePathname();
  const work = useRef<HTMLDetailsElement>(null);
  const sheet = useRef<HTMLDetailsElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    work.current?.removeAttribute("open");
    sheet.current?.removeAttribute("open");
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = (e: Event) => {
      for (const d of [work.current, sheet.current]) {
        if (!d?.open) continue;
        if (e instanceof KeyboardEvent ? e.key === "Escape" : !d.contains(e.target as Node)) {
          d.removeAttribute("open");
          if (d === sheet.current) setOpen(false);
          if (e instanceof KeyboardEvent) (d.querySelector("summary") as HTMLElement | null)?.focus();
        }
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <ul className="hidden items-center gap-1 text-sm lg:flex">
        <li>
          <details ref={work} className="relative">
            <summary className="flex min-h-11 items-center gap-1 rounded-full px-3 hover:bg-ink-3">
              Work <span aria-hidden="true" className="text-xs text-muted">▾</span>
            </summary>
            <div className="card absolute left-0 top-full mt-2 w-[22rem] p-2 shadow-2xl">
              <Link href="/work/" className="block rounded-xl px-4 py-3 hover:bg-ink-3">
                <span className="font-semibold">All work</span>
                <span className="block text-sm text-muted">Every live project, by what it fixes</span>
              </Link>
              {services.map((s) => (
                <Link key={s.href} href={s.href} className="block rounded-xl px-4 py-3 hover:bg-ink-3" aria-current={pathname === s.href ? "page" : undefined}>
                  <span className="font-semibold">{s.label}</span>
                  <span className="block text-sm text-muted">{s.outcome}</span>
                </Link>
              ))}
            </div>
          </details>
        </li>
        <li>
          <Link href="/process/" className="flex min-h-11 items-center rounded-full px-3 hover:bg-ink-3" aria-current={pathname === "/process/" ? "page" : undefined}>
            How it works
          </Link>
        </li>
        <li>
          <Link href="/process/#pricing" className="flex min-h-11 items-center rounded-full px-3 hover:bg-ink-3">
            Pricing
          </Link>
        </li>
      </ul>

      <details ref={sheet} className="order-2 lg:hidden" onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
        <summary className="grid size-11 place-items-center rounded-full border border-line" aria-label={open ? "Close menu" : "Open menu"}>
          <span aria-hidden="true" className="relative block h-3 w-4">
            <span className={`absolute left-0 h-0.5 w-4 bg-cream transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-4 bg-cream transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-4 bg-cream transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </summary>
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-ink px-[clamp(16px,4vw,56px)] pb-10 pt-4">
          <ul className="divide-y divide-line">
            <li>
              <Link href="/" className="display block py-4 text-2xl">
                Home
              </Link>
            </li>
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="block py-4">
                  <span className="display block text-2xl">{s.label}</span>
                  <span className="text-sm text-muted">{s.outcome}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/process/" className="display block py-4 text-2xl">
                How it works
              </Link>
            </li>
            <li>
              <Link href="/process/#pricing" className="display block py-4 text-2xl">
                Pricing
              </Link>
            </li>
          </ul>
          <div className="mt-6 grid gap-3">
            <Link href="/book/" className="btn btn-solid" data-track="nav-book">
              Book a free call →
            </Link>
            <a href={whatsapp} className="btn btn-ghost" target="_blank" rel="noopener" data-track="whatsapp-click" data-where="menu">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </div>
        </div>
      </details>
    </>
  );
}
