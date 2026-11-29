import type { ReactNode } from "react";
import { FaqList } from "@/components/blocks";
import { buildSections } from "@/components/pages/sections";
import { ContentPage, QuoteBlock, WhyChoose, pageFaqs, type Section, type Source } from "@/components/templates";
import { getPage, shortLabel } from "@/lib/content";
import type { ImageKey } from "@/lib/images";
import { webPageSchema } from "@/lib/schema";
import type { Crumb } from "@/components/ui";

/** A core page laid out like the content pages: hero, sections from the sheet's H2 outline, FAQs and a quote CTA. */
export function CoreContent({
  slug,
  img,
  lead,
  own,
  faqs,
  quote = "move",
  sources,
  schemaType = "WebPage",
  extraSchema = [],
  crumbs,
  related,
  relatedTitle,
  after,
}: {
  slug: string;
  img?: ImageKey;
  lead: ReactNode;
  own: Record<string, ReactNode | string | undefined>;
  faqs?: { fallbackCategories?: string[]; fallbackTargets?: string[]; min?: number; max?: number };
  quote?: string;
  sources?: Source[];
  schemaType?: string;
  extraSchema?: object[];
  crumbs?: Crumb[];
  related?: string[];
  relatedTitle?: string;
  after?: Section[];
}) {
  const page = getPage(slug);
  const items = pageFaqs(slug, faqs ?? {});
  const sections = buildSections(page, own, {
    faqs: items.length ? <FaqList items={items} /> : null,
    quote: <QuoteBlock what={quote} />,
    why: <WhyChoose />,
  });
  if (after) sections.push(...after);
  if (items.length && !sections.some((s) => /faq|question/i.test(s.h2))) sections.push({ h2: "Frequently asked questions", body: <FaqList items={items} /> });
  if (!sections.some((s) => /quote|exact price|let us arrange/i.test(s.h2))) sections.push({ h2: "Get your free quote", body: <QuoteBlock what={quote} /> });
  return (
    <ContentPage
      page={page}
      crumbs={crumbs ?? [{ name: shortLabel(page), href: slug }]}
      lead={lead}
      img={img}
      sections={sections}
      sources={sources}
      related={related}
      relatedTitle={relatedTitle}
      schema={[webPageSchema({ type: schemaType, name: page.h1, description: page.description, path: slug }), ...extraSchema]}
    />
  );
}
