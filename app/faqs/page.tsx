import { CtaBand, FaqList, PageHero } from "@/components/blocks";
import { slugify } from "@/components/Rich";
import { JsonLd } from "@/components/ui";
import { faqs, getPage } from "@/lib/content";
import { metaFor } from "@/lib/meta";
import { faqSchema, webPageSchema } from "@/lib/schema";

const SLUG = "/faqs";
export const metadata = metaFor(SLUG, { img: "family" });

/** Sheet H2s first, in the sheet's order, then the other FAQ categories so every published answer has a home. */
const GROUPS: [string, string[]][] = [
  ["Booking and quotes", ["Booking and planning"]],
  ["Prices and payment", ["Prices and costs"]],
  ["Insurance and protection", ["Insurance and trust"]],
  ["Packing and materials", ["Packing"]],
  ["Parking and access in London", ["London parking and access"]],
  ["Storage", ["Storage"]],
  ["Man and van and single items", ["Man and van", "Specialist items"]],
  ["Office and business moves", ["Office and commercial"]],
  ["Students and renters", ["Students and renters"]],
  ["Long distance moves", ["Long distance"]],
  ["London areas we cover", ["Areas and coverage", "Local questions for AI search"]],
  ["About Boxhubb London", ["About Boxhubb London"]],
  ["Moving to and living in London", ["Moving life and London"]],
];

export default function Page() {
  const page = getPage(SLUG);
  const groups = GROUPS.map(([h, cats]) => ({ h, items: faqs.filter((f) => cats.includes(f.category)) })).filter((g) => g.items.length);
  const all = groups.flatMap((g) => g.items);
  return (
    <>
      <JsonLd data={[webPageSchema({ type: "FAQPage", name: page.h1, description: page.description, path: SLUG }), faqSchema(all)!]} />
      <PageHero
        crumbs={[{ name: "FAQs", href: SLUG }]}
        title={
          <>
            Removals questions, <mark>answered</mark>
          </>
        }
        lead={`Straight answers to the ${all.length} questions Londoners ask us most about prices, packing, parking, insurance and storage.`}
        img="family"
      />
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 940 }}>
          <nav className="cat-tabs" aria-label="FAQ topics">
            {groups.map((g) => (
              <a key={g.h} href={`#${slugify(g.h)}`}>
                {g.h}
              </a>
            ))}
          </nav>
          {groups.map((g) => (
            <section key={g.h} id={slugify(g.h)} style={{ marginTop: 44, scrollMarginTop: 140 }} aria-labelledby={`${slugify(g.h)}-h`}>
              <h2 id={`${slugify(g.h)}-h`} style={{ fontSize: "clamp(24px,3vw,32px)", marginBottom: 18 }}>
                {g.h}
              </h2>
              <FaqList items={g.items} schema={false} openFirst={false} />
            </section>
          ))}
        </div>
      </section>
      <CtaBand
        title={
          <>
            Still have a question? <mark>Ask our team.</mark>
          </>
        }
        text="Call, WhatsApp or use the quote form. We reply in around 10 minutes."
      />
    </>
  );
}
