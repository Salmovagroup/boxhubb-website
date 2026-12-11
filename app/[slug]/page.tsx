import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FaqList, LinkGrid } from "@/components/blocks";
import { buildSections } from "@/components/pages/sections";
import { AreasCovered, ContentPage, PricingBlock, QuoteBlock, TFL_SOURCES, WhyChoose, pageFaqs, type Source } from "@/components/templates";
import { areasIn, regionBySlug, type RegionKey } from "@/content/areas";
import { extraLongDistance, routeBySlug, type Route } from "@/content/routes";
import { serviceBySlug, services, type ServiceCopy } from "@/content/services";
import { storageBySlug, storagePages } from "@/content/storage";
import { luggagePages } from "@/content/luggage";
import { Ctas } from "@/components/ui";
import { LuggageBooking } from "@/components/LuggageBooking";
import { findPage, labelFor, pages, type PlanPage } from "@/lib/content";
import { metaFor } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { site } from "@/lib/site";

/**
 * Every top level page that is not a core page with its own folder:
 * service pages, storage pages, long distance routes and the regional service and storage pages.
 */
const copyBySlug = new Map<string, ServiceCopy>([...services, ...storagePages, ...luggagePages, ...extraLongDistance].map((s) => [s.slug, s]));

const REGIONAL = /^\/(house-removals|man-and-van|office-removals)-(central|north|south|east|west)-london$/;
const REGIONAL_STORAGE = /^\/storage-(central|north|south|east|west)-london$/;

type Kind =
  | { kind: "service"; copy: ServiceCopy }
  | { kind: "route"; route: Route }
  | { kind: "regional"; base: ServiceCopy; region: RegionKey }
  | { kind: "regionalStorage"; region: RegionKey };

function kindFor(slug: string): Kind | null {
  const copy = copyBySlug.get(slug);
  if (copy) return { kind: "service", copy };
  const route = routeBySlug.get(slug);
  if (route) return { kind: "route", route };
  const m = slug.match(REGIONAL);
  if (m) return { kind: "regional", base: serviceBySlug.get(`/${m[1]}-london`)!, region: `${m[2]}-london` as RegionKey };
  const s = slug.match(REGIONAL_STORAGE);
  if (s) return { kind: "regionalStorage", region: `${s[1]}-london` as RegionKey };
  return null;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return pages
    .filter((p) => /^\/[^/]+$/.test(p.slug) && kindFor(p.slug))
    .map((p) => ({ slug: p.slug.slice(1) }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = `/${(await params).slug}`;
  const k = kindFor(slug);
  if (!k || !findPage(slug)) return {};
  const img = k.kind === "service" ? k.copy.img : k.kind === "route" ? "longDistance" : k.kind === "regional" ? k.base.img : "storage";
  return metaFor(slug, { img, noindex: k.kind === "service" && !!k.copy.needsConfirm });
}

export default async function Page({ params }: Props) {
  const slug = `/${(await params).slug}`;
  const k = kindFor(slug);
  const page = findPage(slug);
  if (!k || !page) notFound();
  switch (k.kind) {
    case "service":
      return <ServicePage page={page} copy={k.copy} />;
    case "route":
      return <RoutePage page={page} route={k.route} />;
    case "regional":
      return <RegionalServicePage page={page} base={k.base} region={k.region} />;
    case "regionalStorage":
      return <RegionalStoragePage page={page} region={k.region} />;
  }
}

/* ---------- Service and storage pages ---------- */

const isStorage = (c: ServiceCopy) => storageBySlug.has(c.slug) || c.group === "Storage";

function crumbsFor(page: PlanPage, parent?: { name: string; href: string }) {
  return [...(parent ? [parent] : [{ name: "Services", href: "/services" }]), { name: labelFor(page.slug), href: page.slug }];
}

function ServicePage({ page, copy }: { page: PlanPage; copy: ServiceCopy }) {
  if (copy.group === "Luggage storage and delivery") return <LuggagePage page={page} copy={copy} />;
  const storage = isStorage(copy);
  const faqs = pageFaqs(page.slug, {
    fallbackCategories: storage ? ["Storage"] : copy.group === "Business moves" ? ["Office and commercial"] : copy.group === "Man and van and furniture" ? ["Man and van"] : ["Booking and planning"],
    fallbackTargets: storage ? ["/storage-london"] : undefined,
  });
  const sections = buildSections(page, copy.sections, {
    areas: <AreasCovered service={copy.name} />,
    why: <WhyChoose />,
    faqs: faqs.length ? <FaqList items={faqs} /> : null,
    quote: <QuoteBlock what={copy.name} />,
    pricing: <PricingBlock service={copy.name} text={copy.pricing} />,
  });
  if (!sections.some((s) => /faq|question/i.test(s.h2)) && faqs.length) sections.push({ h2: `${copy.name}: your questions answered`, body: <FaqList items={faqs} /> });
  if (!sections.some((s) => /quote/i.test(s.h2))) sections.push({ h2: "Get your free quote", body: <QuoteBlock what={copy.name} /> });
  const sources: Source[] = storage ? [TFL_SOURCES[1]] : TFL_SOURCES;
  return (
    <ContentPage
      page={page}
      crumbs={crumbsFor(page, storage ? { name: "Storage", href: "/storage-london" } : undefined)}
      lead={copy.lead}
      img={copy.img}
      sections={sections}
      sources={sources}
      schema={[serviceSchema({ name: page.h1, description: page.description, path: page.slug, serviceType: copy.name })]}
    />
  );
}

/* ---------- Luggage storage and delivery ---------- */

function LuggageQuote({ copy }: { copy: ServiceCopy }) {
  return (
    <>
      <p>
        Tell us where to collect your bags, where they need to go, how many there are and when. We will come back with one fixed price for your {copy.name.toLowerCase()}, with no obligation.
      </p>
      <div style={{ marginTop: 16 }}>
        <Ctas quoteHref="#book" quoteLabel="Book your collection" />
      </div>
    </>
  );
}

/** What the booking form at the top of each luggage page starts on. Exact options are in lib/luggage-options.ts. */
const BOOKING: Record<string, { sub?: string; how?: string }> = {
  "/luggage-collection-and-delivery-london": { how: "Collect and deliver" },
  "/heathrow-luggage-storage": { sub: "Heathrow" },
  "/gatwick-luggage-storage": { sub: "Gatwick" },
  "/stansted-luggage-storage": { sub: "Stansted" },
  "/luton-airport-luggage-storage": { sub: "Luton" },
  "/london-city-airport-luggage-storage": { sub: "London City" },
  "/long-term-luggage-storage-london": { how: "Long term (30 days or more)" },
  "/parcel-storage-london": { sub: "Parcel storage" },
};

function LuggagePage({ page, copy }: { page: PlanPage; copy: ServiceCopy }) {
  const hub = page.slug === "/luggage-storage-london";
  const airport = copy.icon === "plane" && page.slug !== "/airport-luggage-storage-london";
  const faqs = pageFaqs(page.slug, {
    fallbackTargets: airport ? ["/airport-luggage-storage-london"] : ["/luggage-storage-london"],
    fallbackCategories: ["Luggage storage and delivery"],
    min: 4,
    max: 6,
  });
  const quote = <LuggageQuote copy={copy} />;
  const sections = buildSections(page, copy.sections, {
    areas: <AreasCovered service={copy.name} />,
    faqs: faqs.length ? <FaqList items={faqs} /> : null,
    quote,
  });
  if (!sections.some((s) => /quote/i.test(s.h2))) sections.push({ h2: "Get your free quote", body: quote });
  const parent = hub ? undefined : airport ? { name: "Airport luggage storage", href: "/airport-luggage-storage-london" } : { name: "Luggage storage", href: "/luggage-storage-london" };
  return (
    <ContentPage
      page={page}
      crumbs={[{ name: "Services", href: "/services" }, ...(parent ? [parent] : []), { name: labelFor(page.slug), href: page.slug }]}
      lead={copy.lead}
      img={copy.img}
      sections={sections}
      related={copy.related}
      heroAside={<LuggageBooking cat={copy.quoteCat ?? "storage"} {...BOOKING[page.slug]} page={page.slug} />}
      relatedTitle="More luggage services"
      sources={copy.sources}
      schema={[serviceSchema({ name: page.h1, description: page.description, path: page.slug, serviceType: copy.name, area: copy.area })]}
    />
  );
}

/* ---------- Long distance routes ---------- */

function RoutePage({ page, route }: { page: PlanPage; route: Route }) {
  const c = route.city;
  const faqs = pageFaqs(page.slug, { fallbackTargets: ["/long-distance-removals"], fallbackCategories: ["Long distance"], min: 4, max: 6 });
  const own: Record<string, React.ReactNode> = {
    [`Moving from London to ${c}: what to expect`]: (
      <>
        <p>
          A move from London to {c} is a long day for your belongings, so we plan it as a project. We confirm the inventory with you, agree a loading time at your London home and a delivery window in {c}, and send a crew who stays with your things from the first box to the last.
        </p>
        <p>
          {route.overnight
            ? `At ${route.miles}, most London to ${c} moves run over two days. We load on day one, keep the van in secure parking overnight and deliver the next morning, which also gives your crew the rest the law requires.`
            : `At ${route.miles}, most London to ${c} moves are loaded in the morning and delivered the same afternoon or evening. Larger homes are sometimes packed the day before so the move itself runs to time.`}
        </p>
        <p>
          Your fixed price covers the crew, the van, fuel, tolls, protective materials and goods in transit insurance. Packing, storage and dismantling are shown as separate lines, so you only pay for what you need.
        </p>
      </>
    ),
    "Journey time and distance": (
      <>
        <ul className="tick-list">
          <li>
            <strong>Distance:</strong> {route.miles} from central London.
          </li>
          <li>
            <strong>Driving time:</strong> {route.time}, not counting loading and unloading.
          </li>
          <li>
            <strong>Usual route:</strong> {route.road}.
          </li>
          <li>
            <strong>Delivery:</strong> {route.overnight ? "usually the day after collection" : "usually the same day as collection"}.
          </li>
        </ul>
        <p>Times are a guide. We check traffic and roadworks the day before and keep you updated on the day by phone or WhatsApp.</p>
      </>
    ),
    "Full load or part load": (
      <>
        <p>
          With a <strong>full load</strong>, a van and crew are booked just for you. Your things go straight from your London home to your new address in {c}, on the date you choose. This is the best option for a whole house or when dates are fixed.
        </p>
        <p>
          With a <strong>part load</strong>, your items share space with other customers heading the same way, and you pay only for the space you use. It suits a flat, a room's worth of furniture or a student move when your dates are flexible. Read more about <Link href="/part-load-removals">part load removals</Link>.
        </p>
      </>
    ),
    [`Prices for London to ${c} moves`]: (
      <PricingBlock
        service={`London to ${c} removals`}
        text={`The price of a London to ${c} move depends mainly on how much you are moving, which sets the size of the van and crew, plus ${route.overnight ? "the overnight stay, " : ""}the access at both addresses and the day of the week. Midweek dates outside school holidays are usually cheaper.`}
      />
    ),
    "Packing, storage and timing": (
      <>
        <p>
          Long journeys put more strain on boxes and furniture, so we wrap every item in blankets and stretch wrap and load the van to stop anything moving. You can pack yourself, or book our <Link href="/packing-services-london">packing service</Link> the day before.
        </p>
        <p>
          If your {c} home is not ready on the day you leave London, we can hold your belongings in <Link href="/storage-during-your-move">storage during your move</Link> and deliver them when you have the keys.
        </p>
        <p>Book four to six weeks ahead if you can, especially for Fridays, month ends and the summer.</p>
      </>
    ),
    [`Living in ${c}: a quick guide for Londoners`]: (
      <>
        <p>{route.living}</p>
        <p>Popular areas with people moving from London include:</p>
        <ul className="tick-list">
          {route.neighbourhoods.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        {route.council ? (
          <p>
            For council tax, bins and parking permits after you move, see{" "}
            <a href={route.council.url} target="_blank" rel="noopener">
              {route.council.name}
            </a>
            .
          </p>
        ) : null}
      </>
    ),
  };
  const sections = buildSections(page, own, {
    faqs: faqs.length ? <FaqList items={faqs} /> : null,
    quote: <QuoteBlock what={`move to ${c}`} />,
  });
  return (
    <ContentPage
      page={page}
      crumbs={[
        { name: "Long distance removals", href: "/long-distance-removals" },
        { name: `London to ${c}`, href: page.slug },
      ]}
      lead={`Boxhubb London moves homes from any London postcode to ${c}. The journey is ${route.miles}, around ${route.time}, and we give you one fixed price that includes the crew, van, fuel and insurance.`}
      img="longDistance"
      sections={sections}
      sources={[
        { label: "GOV.UK: Change the address on your driving licence", url: "https://www.gov.uk/change-address-driving-licence" },
        ...(route.council ? [{ label: route.council.name, url: route.council.url }] : []),
      ]}
      schema={[serviceSchema({ name: page.h1, description: page.description, path: page.slug, serviceType: "Long distance removals", area: ["London", c] })]}
    />
  );
}

/* ---------- Regional service pages (house removals, man and van, office removals per region) ---------- */

function AreaPostcodes({ region }: { region: RegionKey }) {
  return (
    <LinkGrid
      links={areasIn(region).map((a) => ({ href: `/areas/${a.slug}`, label: a.name, note: a.borough, code: a.postcodes.slice(0, 3).join(" ") }))}
    />
  );
}

const SERVICE_NOTE: Record<string, (region: string) => string> = {
  "/house-removals-london": (r) =>
    `Our house removals in ${r} cover everything from a one bed flat to a five bed family home. We send a crew and van sized to your inventory, wrap and protect your furniture, and place every item in the right room at your new address.`,
  "/man-and-van-london": (r) =>
    `Our man and van service in ${r} is ideal for smaller moves, single items, marketplace collections and student moves. Book one or two movers with a Luton van, by the hour or for a fixed price.`,
  "/office-removals-london": (r) =>
    `We move offices of every size across ${r}, planned around your working week. Desks, IT and files are labelled by floor and desk so your team can sit down and log on the next morning.`,
};

function RegionalServicePage({ page, base, region }: { page: PlanPage; base: ServiceCopy; region: RegionKey }) {
  const r = regionBySlug.get(region)!;
  const what = base.name;
  const faqs = pageFaqs(page.slug, {
    fallbackTargets: [base.slug, `/areas/${region}`],
    fallbackCategories: base.slug === "/office-removals-london" ? ["Office and commercial"] : ["London parking and access"],
    min: 4,
    max: 6,
  });
  const own: Record<string, React.ReactNode> = {
    [`${what} services in ${r.name}`]: (
      <>
        <p>{SERVICE_NOTE[base.slug]?.(r.name) ?? base.lead}</p>
        <p>{r.intro}</p>
        <p>
          Read more about our <Link href={base.slug}>{what.toLowerCase()} across London</Link>, or see our guide to <Link href={`/areas/${region}`}>moving in {r.name}</Link>.
        </p>
      </>
    ),
    "Areas and postcodes we cover": (
      <>
        <p>
          We cover every {r.postcodes} postcode in {r.name}, across the boroughs of {r.boroughs.join(", ")}. Popular areas include:
        </p>
        <AreaPostcodes region={region} />
      </>
    ),
    [`Prices for ${what.toLowerCase()} in ${r.name}`]: <PricingBlock service={`${what} in ${r.name}`} text={base.pricing} />,
    "Local parking and access tips": (
      <ul className="tick-list">
        {r.access.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    ),
    [`Why choose Boxhubb in ${r.name}`]: <WhyChoose place={r.name} />,
  };
  const sections = buildSections(page, own, {
    faqs: faqs.length ? <FaqList items={faqs} /> : null,
    quote: <QuoteBlock what={`${what.toLowerCase()} in ${r.name}`} />,
  });
  return (
    <ContentPage
      page={page}
      crumbs={[
        { name: "Areas", href: "/areas" },
        { name: r.name, href: `/areas/${region}` },
        { name: page.h1, href: page.slug },
      ]}
      lead={`${page.h1.replace(/^Home Removals/, "House removals")} by ${site.name}: insured local crews, one fixed price and parking sorted before the day, across all ${r.postcodes} postcodes.`}
      img={base.img}
      sections={sections}
      sources={TFL_SOURCES}
      schema={[serviceSchema({ name: page.h1, description: page.description, path: page.slug, serviceType: what, area: r.name })]}
    />
  );
}

/* ---------- Regional storage pages ---------- */

function RegionalStoragePage({ page, region }: { page: PlanPage; region: RegionKey }) {
  const r = regionBySlug.get(region)!;
  const faqs = pageFaqs(page.slug, { fallbackTargets: ["/storage-london", "/storage-during-your-move"], fallbackCategories: ["Storage"], min: 4, max: 6 });
  const options = ["/storage-during-your-move", "/storage-by-the-box", "/short-term-storage-london", "/long-term-storage-london", "/furniture-storage-london", "/business-storage-london"]
    .map((s) => copyBySlug.get(s))
    .filter((s): s is ServiceCopy => !!s);
  const own: Record<string, React.ReactNode> = {
    [`How storage works in ${r.name}`]: (
      <>
        <p>
          Our storage in {r.name} is collection storage: you do not need to hire a van or visit a unit. We collect from your home or office anywhere in {r.postcodes}, wrap and list every item, store it in a secure facility and deliver it back when you are ready.
        </p>
        <ol className="steps-list">
          <li>Tell us what you need to store and for how long.</li>
          <li>We collect on a date that suits you, with blankets and wrap for furniture.</li>
          <li>Your belongings are stored securely and you get an inventory.</li>
          <li>Ask for everything back, or just a few items, and we deliver anywhere in London or the UK.</li>
        </ol>
      </>
    ),
    "Areas we collect from": (
      <>
        <p>
          We collect from every part of {r.name}, including the boroughs of {r.boroughs.join(", ")}.
        </p>
        <AreaPostcodes region={region} />
      </>
    ),
    "Storage options": (
      <LinkGrid links={options.map((o) => ({ href: o.slug, label: o.name, note: o.card }))} />
    ),
    Prices: (
      <PricingBlock
        service={`Storage in ${r.name}`}
        text={`Storage prices depend on how much space your belongings take up, how long you store them and whether you need us to collect and deliver. Longer stays and collections combined with a move usually work out cheaper per week.`}
      />
    ),
  };
  const sections = buildSections(page, own, {
    faqs: faqs.length ? <FaqList items={faqs} /> : null,
    quote: <QuoteBlock what={`storage in ${r.name}`} />,
  });
  return (
    <ContentPage
      page={page}
      crumbs={[
        { name: "Storage", href: "/storage-london" },
        { name: page.h1, href: page.slug },
      ]}
      lead={`Secure storage for homes and businesses in ${r.name}. We collect from your door anywhere in ${r.postcodes}, store your things safely and bring them back when you need them.`}
      img="storage"
      sections={sections}
      sources={[TFL_SOURCES[1]]}
      schema={[serviceSchema({ name: page.h1, description: page.description, path: page.slug, serviceType: "Storage", area: r.name })]}
    />
  );
}
