/** Deployment config. Content lives in src/content/kb.ts. */
export const site = {
  /** TODO(launch): set NEXT_PUBLIC_SITE_URL to the real domain. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://elevated-tech.marvinmcv.workers.dev").replace(/\/$/, ""),
} as const;
