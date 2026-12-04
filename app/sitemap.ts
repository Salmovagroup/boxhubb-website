export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { extraLongDistance } from "@/content/routes";
import { services } from "@/content/services";
import { storagePages } from "@/content/storage";
import { allPaths } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

/** Pages kept out of search until Boxhubb confirms their facts (they carry noindex too). */
const NOINDEX = new Set([
  "/login",
  "/reviews",
  "/terms-and-conditions",
  "/blog",
  ...[...services, ...storagePages, ...extraLongDistance].filter((s) => s.needsConfirm).map((s) => s.slug),
]);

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
