import type { ReactNode } from "react";
import { PageHero } from "@/components/blocks";
import { slugify } from "@/components/Rich";
import { JsonLd } from "@/components/ui";
import { getPage, shortLabel } from "@/lib/content";
import { webPageSchema } from "@/lib/schema";
import { contentReviewed, site } from "@/lib/site";

/** Plain, readable layout for the legal and utility pages. */
export function LegalPage({ slug, lead, sections }: { slug: string; lead: ReactNode; sections: [string, ReactNode][] }) {
  const page = getPage(slug);
  return (
    <>
      <JsonLd data={webPageSchema({ name: page.h1, description: page.description, path: slug })} />
      <PageHero crumbs={[{ name: shortLabel(page), href: slug }]} title={page.h1} lead={lead} badges={false} ctas={false} />
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 940 }}>
          <article className="prose">
            <p>
              <strong>Last updated: {contentReviewed}.</strong> {site.legalName} (company number {site.companyNumber}), trading as {site.name}, {site.address.street}, {site.address.city} {site.address.postcode}.
            </p>
            {sections.map(([h, body]) => (
              <section key={h} aria-labelledby={slugify(h)}>
                <h2 id={slugify(h)}>{h}</h2>
                {body}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
