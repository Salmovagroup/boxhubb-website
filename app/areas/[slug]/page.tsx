import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaqList, LinkGrid } from "@/components/blocks";
import { buildSections } from "@/components/pages/sections";
import { ContentPage, PricingBlock, QuoteBlock, TFL_SOURCES, WhyChoose, pageFaqs } from "@/components/templates";
import { areaBySlug, areas, areasIn, regionBySlug, regions, type Area, type Region } from "@/content/areas";
import { findPage, pathExists, type PlanPage } from "@/lib/content";
import type { ImageKey } from "@/lib/images";
import { metaFor } from "@/lib/meta";
import { itemListSchema, serviceSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...regions.map((r) => r.slug), ...areas.map((a) => a.slug)].filter((s) => findPage(`/areas/${s}`)).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const REGION_IMG: Record<string, ImageKey> = {
  "central-london": "handshake",
  "north-london": "hallway",
  "south-london": "family",
  "east-london": "van",
  "west-london": "sofa",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const region = regionBySlug.get(slug as Region["slug"]) ?? regionBySlug.get(areaBySlug.get(slug)?.region as Region["slug"]);
  return metaFor(`/areas/${slug}`, { img: REGION_IMG[region?.slug ?? "central-london"] });
}

export default async function Page({ params }: Props) {
  const slug = (await params).slug;
  const page = findPage(`/areas/${slug}`);
  if (!page) notFound();
  const region = regionBySlug.get(slug as Region["slug"]);
  if (region) return <RegionHub page={page} region={region} />;
  const area = areaBySlug.get(slug);
  if (!area) notFound();
  return <AreaPage page={page} area={area} />;
}

const SERVICES = [
  { href: "/house-removals-london", note: "Whole homes, packed and placed room by room" },
  { href: "/flat-removals-london", note: "Stairs, lifts and concierge rules planned" },
  { href: "/man-and-van-london", note: "Smaller moves and single items" },
  { href: "/office-removals-london", note: "Planned around your working week" },
  { href: "/packing-services-london", note: "Fragile items or the whole home" },
  { href: "/storage-during-your-move", note: "When completion dates do not line up" },
];

function AreaPage({ page, area }: { page: PlanPage; area: Area }) {
  const region = regionBySlug.get(area.region)!;
  const nearby = area.nearby.map((s) => areaBySlug.get(s)).filter((a): a is Area => !!a);
  const faqs = pageFaqs(page.slug, { fallbackTargets: [`/areas/${area.region}`], fallbackCategories: ["London parking and access", "Areas and coverage"], min: 4, max: 6 });
  const regional = ["house-removals", "man-and-van", "office-removals"].map((s) => `/${s}-${area.region}`).filter(pathExists);
  const own: Record<string, React.ReactNode> = {
    [`Our removal services in ${area.name}`]: (
      <>
        <p>{area.homes}</p>
        <LinkGrid links={SERVICES} />
      </>
    ),
    [`Moving in ${area.name}: local know how`]: (
      <ul className="tick-list">
        {area.access.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    ),
    "Postcodes and nearby areas we cover": (
      <>
        <p>
          We cover every {area.name} postcode, including <strong>{area.postcodes.join(", ")}</strong>, and the streets around them in {area.borough}. We also move people to and from nearby areas:
        </p>
        <LinkGrid links={nearby.map((n) => ({ href: `/areas/${n.slug}`, label: n.name, code: n.postcodes[0], note: n.borough }))} />
        <p>
          See all <Link href={`/areas/${region.slug}`}>{region.name} areas</Link>
          {regional.length ? (
            <>
              , or our {region.name} pages for{" "}
              {regional.map((r, i) => (
                <span key={r}>
                  {i ? (i === regional.length - 1 ? " and " : ", ") : ""}
                  <Link href={r}>{r.includes("house") ? "house removals" : r.includes("van") ? "man and van" : "office removals"}</Link>
                </span>
              ))}
            </>
          ) : null}
          .
        </p>
      </>
    ),
    [`Parking suspensions in ${area.borough}`]: (
      <>
        <p>
          If the van cannot park legally close to your door, the council can suspend a parking bay for your move day. In {area.name}, suspensions are handled by{" "}
          <a href={area.council.url} target="_blank" rel="noopener">
            {area.council.name}
          </a>
          , and you usually need to apply at least a couple of weeks ahead.
        </p>
        <p>
          We check the street when we quote and can apply for you. Read our guide to <Link href="/parking-suspension-for-removals-london">parking suspensions for London moves</Link>.
        </p>
      </>
    ),
    [`Removal prices in ${area.name}`]: (
      <PricingBlock
        service={`Removals in ${area.name}`}
        text={`Removal prices in ${area.name} depend on the size of your home, stairs and lifts at each address, how close the van can park and the day you move. Short local moves within ${area.borough} are often finished in half a day.`}
      />
    ),
  };
  const sections = buildSections(page, own, {
    faqs: faqs.length ? <FaqList items={faqs} /> : null,
    quote: <QuoteBlock what={`move in ${area.name}`} />,
  });
  return (
    <ContentPage
      page={page}
      crumbs={[
        { name: "Areas", href: "/areas" },
        { name: region.name, href: `/areas/${region.slug}` },
        { name: area.name, href: page.slug },
      ]}
      lead={area.intro}
      img={REGION_IMG[area.region]}
      sections={sections}
      related={[`/areas/${region.slug}`, ...nearby.slice(0, 3).map((n) => `/areas/${n.slug}`), "/parking-suspension-for-removals-london"]}
      relatedTitle={`More areas near ${area.name}`}
      sources={[{ label: area.council.name, url: area.council.url }, TFL_SOURCES[1]]}
      schema={[serviceSchema({ name: page.h1, description: page.description, path: page.slug, serviceType: "Removals", area: `${area.name}, London`, postcode: area.postcodes[0] })]}
    />
  );
}

function RegionHub({ page, region }: { page: PlanPage; region: Region }) {
  const list = areasIn(region.slug);
  const faqs = pageFaqs(page.slug, { fallbackCategories: ["Areas and coverage", "London parking and access"], min: 4, max: 6 });
  const regional = ["house-removals", "man-and-van", "office-removals"].map((s) => `/${s}-${region.slug}`).filter(pathExists);
  const own: Record<string, React.ReactNode> = {
    [`Areas we cover in ${region.name}`]: (
      <>
        <p>{region.intro}</p>
        <LinkGrid links={list.map((a) => ({ href: `/areas/${a.slug}`, label: a.name, code: a.postcodes[0], note: a.borough }))} />
      </>
    ),
    [`Our removal services in ${region.name}`]: (
      <>
        <p>Every service is available across {region.name}. These pages focus on the region:</p>
        <LinkGrid links={[...regional, ...(pathExists(`/storage-${region.slug}`) ? [`/storage-${region.slug}`] : [])]} />
        <p>
          Or browse <Link href="/services">all our services</Link>.
        </p>
      </>
    ),
    "Postcodes we cover": (
      <>
        <p>
          We cover every {region.postcodes} postcode, across {region.boroughs.join(", ")}:
        </p>
        <ul className="tick-list">
          {list.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`}>{a.name}</Link>: {a.postcodes.join(", ")}
            </li>
          ))}
        </ul>
      </>
    ),
    [`Parking and access in ${region.name}`]: (
      <ul className="tick-list">
        {region.access.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    ),
    "Local moving prices": (
      <PricingBlock service={`Removals in ${region.name}`} text={`Local moves within ${region.name} are priced on the size of your home, access at both ends and the day you choose, with no hourly surprises on a fixed price job.`} />
    ),
    [`Why choose Boxhubb in ${region.name}`]: <WhyChoose place={region.name} />,
  };
  const sections = buildSections(page, own, {
    faqs: faqs.length ? <FaqList items={faqs} /> : null,
    quote: <QuoteBlock what={`move in ${region.name}`} />,
    why: <WhyChoose place={region.name} />,
  });
  if (!sections.some((s) => /quote/i.test(s.h2))) sections.push({ h2: `Get your free ${region.name} quote`, body: <QuoteBlock what={`move in ${region.name}`} /> });
  return (
    <ContentPage
      page={page}
      crumbs={[
        { name: "Areas", href: "/areas" },
        { name: region.name, href: page.slug },
      ]}
      lead={`Local removal crews across ${region.name}, covering ${region.postcodes} postcodes. One fixed price, parking sorted in advance and the same careful team from start to finish.`}
      img={REGION_IMG[region.slug]}
      sections={sections}
      related={regions.filter((r) => r.slug !== region.slug).map((r) => `/areas/${r.slug}`)}
      relatedTitle="Other parts of London"
      sources={TFL_SOURCES}
      schema={[
        serviceSchema({ name: page.h1, description: page.description, path: page.slug, serviceType: "Removals", area: region.name }),
        itemListSchema(`Areas we cover in ${region.name}`, list.map((a) => ({ name: a.name, path: `/areas/${a.slug}` }))),
      ]}
    />
  );
}
