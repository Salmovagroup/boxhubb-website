import type { ReactNode } from "react";
import { CtaBand, FaqSection, PageHero } from "@/components/blocks";
import { pageFaqs } from "@/components/templates";
import { JsonLd, type Crumb } from "@/components/ui";
import { getPage, shortLabel } from "@/lib/content";
import type { ImageKey } from "@/lib/images";
import { itemListSchema, webPageSchema } from "@/lib/schema";

export type HubSection = { h2: string; eyebrow?: string; lead?: ReactNode; body: ReactNode; dark?: boolean };

/** Hub page in the design's style: hero, full width sections that alternate white and tint, FAQs and a CTA band. */
export function HubPage({
  slug,
  img,
  title,
  lead,
  sections,
  items,
  faqs,
  crumbs,
  ctaImg,
}: {
  slug: string;
  img?: ImageKey;
  title?: ReactNode;
  lead: ReactNode;
  sections: HubSection[];
  items: { name: string; path: string }[];
  faqs?: { fallbackCategories?: string[]; fallbackTargets?: string[]; min?: number; max?: number };
  crumbs?: Crumb[];
  ctaImg?: ImageKey;
}) {
  const page = getPage(slug);
  const f = pageFaqs(slug, faqs ?? {});
  return (
    <>
      <JsonLd data={[webPageSchema({ type: "CollectionPage", name: page.h1, description: page.description, path: slug }), itemListSchema(page.h1, items)]} />
      <PageHero crumbs={crumbs ?? [{ name: shortLabel(page), href: slug }]} title={title ?? page.h1} lead={lead} img={img} />
      {sections.map((s, i) => (
        <section key={s.h2} className={`sec${s.dark ? " sec-dark on-dark" : i % 2 ? " sec-tint" : ""}`} id={s.h2.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
          <div className="wrap">
            <div className="head rv">
              {s.eyebrow ? <span className="eyebrow">{s.eyebrow}</span> : null}
              <h2>{s.h2}</h2>
              {s.lead ? <p className="lead">{s.lead}</p> : null}
            </div>
            {s.body}
          </div>
        </section>
      ))}
      <FaqSection items={f} tint={sections.length % 2 === 1} />
      <CtaBand img={ctaImg ?? "van"} />
    </>
  );
}
