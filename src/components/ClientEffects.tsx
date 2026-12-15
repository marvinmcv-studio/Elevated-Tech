"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

declare global {
  interface Window {
    __fx?: boolean;
  }
}

/**
 * All page motion and analytics wiring in one small client component, driven by data attributes
 * so pages stay server components:
 *   data-reveal            fade/slide in when scrolled into view (style --d for delay)
 *   data-words             manifesto: words light up as the block scrolls through the viewport
 *   data-count="50"        count up to the number when visible
 *   data-magnetic          button leans toward the pointer
 *   data-track="hero-book" fires an analytics event on click (data-where / data-slug add context)
 * Everything is visible without JS, and prefers-reduced-motion skips the motion.
 */
export function ClientEffects() {
  const pathname = usePathname();

  // Analytics: one delegated click listener.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const name = el.dataset.track;
      if (!name) return;
      track(name, { where: el.dataset.where, slug: el.dataset.slug, path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    window.__fx = true;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // Reveal
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)");
    if (reduce || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in"));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      reveals.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // Count-up
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    const countIo = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        countIo.unobserve(e.target);
        const el = e.target as HTMLElement;
        const to = Number(el.dataset.count);
        if (reduce || !Number.isFinite(to)) continue;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = "0";
        requestAnimationFrame(step);
      }
    });
    counters.forEach((el) => countIo.observe(el));
    cleanups.push(() => countIo.disconnect());

    // Manifesto words
    const blocks = document.querySelectorAll<HTMLElement>("[data-words]");
    if (blocks.length && !reduce) {
      let raf = 0;
      const update = () => {
        raf = 0;
        const vh = innerHeight;
        blocks.forEach((b) => {
          const r = b.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
          const words = b.querySelectorAll(".w");
          const n = Math.round(p * words.length);
          words.forEach((w, i) => w.classList.toggle("on", i < n));
        });
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      update();
      addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => removeEventListener("scroll", onScroll));
    }

    // Magnetic buttons (fine pointers only)
    if (!reduce && matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.25;
          const y = (e.clientY - r.top - r.height / 2) * 0.35;
          el.style.transform = `translate(${x}px, ${y}px)`;
        };
        const leave = () => (el.style.transform = "");
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
