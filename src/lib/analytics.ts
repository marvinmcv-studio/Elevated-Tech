"use client";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Fire an analytics event. Sends to GA4 (if NEXT_PUBLIC_GA_ID is set) and always pushes
 * to window.dataLayer so a Tag Manager container can pick it up later.
 */
export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event, ...params });
    window.gtag?.("event", event, params);
    if (process.env.NODE_ENV !== "production") {
      console.debug("[analytics]", event, params);
    }
  } catch {
    /* analytics must never break the page */
  }
}

/** Event names from the spec. Elements can also fire them declaratively with data-track="…". */
export const events = {
  heroBook: "hero-book",
  navBook: "nav-book",
  caseBook: "case-book",
  rxOpen: "rx-open",
  rxMessage: "rx-message",
  bookSubmit: "book-submit",
  calculatorUsed: "calculator-used",
  whatsappClick: "whatsapp-click",
} as const;
