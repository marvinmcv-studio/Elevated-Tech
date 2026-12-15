import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { CATEGORIES } from "@/content/kb";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const e = (path: string, priority: number) => ({ url: `${site.url}${path}`, changeFrequency: "monthly" as const, priority });
  return [e("/", 1), e("/work/", 0.9), ...CATEGORIES.map((c) => e(c.path, 0.9)), e("/process/", 0.8), e("/book/", 0.8)];
}
