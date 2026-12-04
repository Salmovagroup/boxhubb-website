export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { allPaths } from "@/lib/content";
import { NOINDEX } from "@/lib/noindex";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return allPaths()
    .filter((p) => !NOINDEX.has(p))
    .map((p) => ({
      url: absoluteUrl(p),
      lastModified: now,
      changeFrequency: p === "/" ? "weekly" : "monthly",
      priority: p === "/" ? 1 : p === "/get-a-quote" ? 0.9 : p.split("/").length === 2 ? 0.8 : 0.6,
    }));
}
