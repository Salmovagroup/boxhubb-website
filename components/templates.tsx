import Link from "next/link";
import type { ReactNode } from "react";
import { CtaBand, FaqList, LinkGrid, PageHero, SideQuote } from "@/components/blocks";
import { Rich, slugify } from "@/components/Rich";
import { Ctas, Eyebrow, Icon, JsonLd, type Crumb } from "@/components/ui";
import { areasIn, regions, type RegionKey } from "@/content/areas";
import type { Faq, PlanPage } from "@/lib/content";
import { faqs, labelFor, pathExists } from "@/lib/content";
import type { ImageKey } from "@/lib/images";
import { images } from "@/lib/images";
import { contentReviewed, site } from "@/lib/site";

export type Section = { h2: string; body: ReactNode };

export type Source = { label: string; url: string };

export const TFL_SOURCES: Source[] = [
  { label: "Transport for London: Congestion Charge", url: "https://tfl.gov.uk/modes/driving/congestion-charge" },
  { label: "Transport for London: ULEZ", url: "https://tfl.gov.uk/modes/driving/ultra-low-emission-zone" },
];

/** Content page: hero, then article with sticky table of contents and quote card, then FAQs and CTA. */
export function ContentPage({
  page,
  crumbs,
  lead,
  img,
  chip,
  sections,
  related,
  relatedTitle = "Related pages",
  sources,
  meta,
  schema,
  heroExtra,
  heroAside,
}: {
  page: PlanPage;
  crumbs: Crumb[];
  lead: ReactNode;
  img?: ImageKey;
  chip?: string;
  sections: Section[];
  related?: string[];
  relatedTitle?: string;
  sources?: Source[];
  meta?: { icon: string; text: string }[];
  schema?: object[];
  heroExtra?: ReactNode;
  heroAside?: ReactNode;
}) {
  const shown = sections.filter((s) => s.body);
  const relatedLinks = Array.from(new Set((related ?? page.links).filter((l) => l !== page.slug && l !== "/get-a-quote" && pathExists(l))));
  return (
    <>
      {schema?.length ? <JsonLd data={schema} /> : null}
      <PageHero crumbs={crumbs} title={page.h1} lead={lead} img={img} aside={heroAside}>
        {heroExtra}
      </PageHero>
      <section className="sec">
        <div className="wrap content-grid">
          <article className="prose">
            {shown.map((s) => (
              <section key={s.h2} aria-labelledby={slugify(s.h2)}>
                <h2 id={slugify(s.h2)}>{s.h2}</h2>
                {s.body}
              </section>
            ))}
            {relatedLinks.length ? (
              <section aria-labelledby="related">
                <h2 id="related">{relatedTitle}</h2>
                <LinkGrid links={relatedLinks} />
              </section>
            ) : null}
            <Sources sources={sources} />
          </article>
          <aside>
            {shown.length > 3 ? (
              <nav className="side-card toc" aria-label="On this page">
                <h3>On this page</h3>
                <ol>
                  {shown.map((s) => (
                    <li key={s.h2}>
                      <a href={`#${slugify(s.h2)}`}>{s.h2}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <SideQuote />
          </aside>
        </div>
      </section>
      <CtaBand img={img === "van" || img === "longDistance" ? "sofa" : "van"} />
    </>
  );
}

export function Sources({ sources }: { sources?: Source[] }) {
  return (
    <div className="sources">
      <p>
        Written by the {site.name} removals team. Last reviewed {contentReviewed}.
      </p>
      {sources?.length ? (
        <>
          <p style={{ marginTop: 8 }}>Useful official sources:</p>
          <ul>
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}

export function WhyChoose({ place = "London" }: { place?: string }) {
  return (
    <>
      <p>Here is what you get with every {site.name} move in {place}:</p>
      <ul className="tick-list">
        <li>
          <strong>One fixed price</strong>, agreed before the day, with fuel, Congestion Charge and ULEZ included.
        </li>
        <li>
          <strong>Fully insured</strong> moves with goods in transit and public liability cover. See <Link href="/insurance-and-guarantees">insurance and guarantees</Link>.
        </li>
        <li>
          <strong>Trained, uniformed crews</strong> who protect floors, doors and stairs before carrying anything.
        </li>
        <li>
          <strong>Local know how</strong>: parking suspensions, lift bookings and loading rules sorted in advance.
        </li>
        <li>
          <strong>Storage when you need it</strong>, from a few days to a few months.
        </li>
        <li>
          <strong>Real people to talk to</strong> by phone and WhatsApp on {site.phone.display}.
        </li>
      </ul>
    </>
  );
}

export function AreasCovered({ service, region }: { service: string; region?: RegionKey }) {
  const list = region ? regions.filter((r) => r.slug === region) : regions;
  return (
    <>
      <p>
        We provide {service.toLowerCase()} across all 32 London boroughs and the City of London. Popular areas include:
      </p>
      {list.map((r) => (
        <div key={r.slug} style={{ marginTop: 14 }}>
          <h3>
            <Link href={`/areas/${r.slug}`}>{r.name}</Link>
          </h3>
          <p style={{ marginTop: 6, lineHeight: 1.9 }}>
            {areasIn(r.slug)
              .map((a) => (
                <Link key={a.slug} href={`/areas/${a.slug}`}>
                  {a.name}
                </Link>
              ))
              .reduce<ReactNode[]>((acc, el, i) => (i ? [...acc, ", ", el] : [el]), [])}
          </p>
        </div>
      ))}
      <p>
        Not listed? We still cover your postcode. <Link href="/get-a-quote">Enter it in our quote form</Link> or see <Link href="/areas">all areas</Link>.
      </p>
    </>
  );
}

export function PricingBlock({ text, service }: { text?: string; service: string }) {
  return (
    <>
      <p>{text ?? `The price of ${service.toLowerCase()} depends on how much you are moving, access at each address, the distance and the day you choose.`}</p>
      <p>
        Every {site.name} quote is a fixed price that includes the crew, the van, fuel, protective materials, insurance and any Congestion Charge or ULEZ. Parking suspension fees, packing, storage and extra items are shown as separate lines so you can see exactly what you are paying for.
      </p>
      <div className="callout info">
        <Icon name="calc" />
        <p>
          For typical London prices by home size, read our <Link href="/removal-prices-london">London removal prices guide</Link>. For an exact price, <Link href="/video-survey">book a free video survey</Link> or <Link href="/get-a-quote">get a quote online</Link>.
        </p>
      </div>
    </>
  );
}

export function QuoteBlock({ what }: { what: string }) {
  return (
    <>
      <p>
        Tell us where you are moving from and to, when, and roughly what you are moving. We will come back with one fixed price for your {what.toLowerCase()}, with no obligation.
      </p>
      <div style={{ marginTop: 16 }}>
        <Ctas />
      </div>
    </>
  );
}

export function FaqBlock({ items }: { items: Pick<Faq, "q" | "a">[] }) {
  if (!items.length) return null;
  return <FaqList items={items} />;
}

/** FAQs for a page: its own FAQs from the sheet, topped up from a category when it has fewer than `min`. */
export function pageFaqs(slug: string, opts: { fallbackCategories?: string[]; fallbackTargets?: string[]; min?: number; max?: number } = {}) {
  const { min = 3, max = 8 } = opts;
  const own = faqs.filter((f) => f.target === slug);
  const extra: Faq[] = [];
  if (own.length < min) {
    for (const t of opts.fallbackTargets ?? []) extra.push(...faqs.filter((f) => f.target === t));
    for (const c of opts.fallbackCategories ?? []) extra.push(...faqs.filter((f) => f.category === c));
  }
  const seen = new Set<string>();
  return [...own, ...extra].filter((f) => (seen.has(f.q) ? false : (seen.add(f.q), true))).slice(0, Math.max(own.length, Math.min(max, own.length + (min - own.length > 0 ? min - own.length + 1 : 0))));
}

export function heroChipFor(img: ImageKey) {
  return images[img] ? "Fully insured crews" : undefined;
}

export { Eyebrow, labelFor };
