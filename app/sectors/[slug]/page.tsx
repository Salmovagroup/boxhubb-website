import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaqList, LinkGrid } from "@/components/blocks";
import { buildSections } from "@/components/pages/sections";
import { ContentPage, QuoteBlock, pageFaqs } from "@/components/templates";
import { sectorBySlug, sectors, type Sector } from "@/content/sectors";
import { serviceBySlug } from "@/content/services";
import { storageBySlug } from "@/content/storage";
import { findPage, type PlanPage } from "@/lib/content";
import { metaFor } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return sectors.filter((s) => findPage(s.slug)).map((s) => ({ slug: s.slug.replace("/sectors/", "") }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = `/sectors/${(await params).slug}`;
  return metaFor(slug, { img: sectorBySlug.get(slug)?.img });
}

const FAQ_CATS: Record<Sector["kind"], string[]> = {
  Residential: ["Booking and planning", "Students and renters"],
  Business: ["Office and commercial"],
  "Public sector and education": ["Office and commercial"],
};

export default async function Page({ params }: Props) {
  const slug = `/sectors/${(await params).slug}`;
  const page = findPage(slug);
  const s = sectorBySlug.get(slug);
  if (!page || !s) notFound();
  return <SectorPage page={page} s={s} />;
}

function SectorPage({ page, s }: { page: PlanPage; s: Sector }) {
  const h = (re: RegExp) => page.h2.find((x) => re.test(x)) ?? "";
  const faqs = pageFaqs(page.slug, { fallbackCategories: FAQ_CATS[s.kind], min: 4, max: 6 });
  const audience = s.name.toLowerCase();
  const own: Record<string, React.ReactNode> = {
    [h(/^How we help/)]: <p>{s.help}</p>,
    [h(/^Services we provide/)]: (
      <LinkGrid
        links={s.services.map((href) => {
          const c = serviceBySlug.get(href) ?? storageBySlug.get(href);
          return { href, label: c?.name, note: c?.card };
        })}
      />
    ),
    [h(/^Planning/)]: (
      <ol className="steps-list">
        {s.planning.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ol>
    ),
    [h(/^Why .*choose/)]: (
      <>
        <p>{s.why}</p>
        <ul className="tick-list">
          <li>One fixed price agreed before the day, with no hidden extras.</li>
          <li>Goods in transit and public liability insurance on every job.</li>
          <li>Trained, uniformed crews who protect floors, doors and lifts.</li>
          <li>Moves planned around your dates, including evenings and weekends.</li>
        </ul>
      </>
    ),
  };
  delete own[""];
  const sections = buildSections(page, own, {
    faqs: faqs.length ? <FaqList items={faqs} /> : null,
    quote: <QuoteBlock what={`move for ${audience}`} />,
  });
  return (
    <ContentPage
      page={page}
      crumbs={[
        { name: "Sectors", href: "/sectors" },
        { name: s.name, href: page.slug },
      ]}
      lead={s.card}
      img={s.img}
      sections={sections}
      related={[...s.services, "/sectors"]}
      schema={[serviceSchema({ name: page.h1, description: page.description, path: page.slug, serviceType: "Removals", audience: s.name })]}
    />
  );
}
