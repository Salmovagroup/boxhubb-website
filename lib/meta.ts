import type { Metadata } from "next";
import { findBlog, findPage } from "@/lib/content";
import { absoluteUrl, site } from "@/lib/site";
import { images, type ImageKey } from "@/lib/images";

/** Metadata for a page in the plan: unique title and description from the sheet, canonical and social tags. */
export function metaFor(slug: string, opts: { img?: ImageKey; noindex?: boolean } = {}): Metadata {
  const p = findPage(slug);
  const b = p ? undefined : findBlog(slug);
  const title = p?.title ?? b?.metaTitle ?? site.name;
  const description = p?.description ?? b?.description ?? site.description;
  const image = images[opts.img ?? "hero"];
  return {
    title: { absolute: title },
    description,
    keywords: p ? [p.keyword, ...p.secondary] : b ? [b.keyword, ...b.secondary] : undefined,
    alternates: { canonical: absoluteUrl(slug) },
    openGraph: {
      title,
      description,
      url: absoluteUrl(slug),
      siteName: site.name,
      locale: "en_GB",
      type: b ? "article" : "website",
      images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.src] },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true },
  };
}
