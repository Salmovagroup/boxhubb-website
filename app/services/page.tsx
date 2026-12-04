import Link from "next/link";
import { Tile } from "@/components/blocks";
import { HubPage, type HubSection } from "@/components/pages/hub";
import { Ctas } from "@/components/ui";
import { extraLongDistance } from "@/content/routes";
import { services, type ServiceCopy } from "@/content/services";
import { storagePages } from "@/content/storage";
import { luggagePages } from "@/content/luggage";
import { metaFor } from "@/lib/meta";

const SLUG = "/services";
export const metadata = metaFor(SLUG, { img: "suitcases" });

const tiles = (list: ServiceCopy[]) => (
  <div className="grid g3">
    {list.map((s, i) => (
      <Tile key={s.slug} href={s.slug} icon={s.icon} title={s.name} text={s.card} delay={i % 3} />
    ))}
  </div>
);

export default function Page() {
  const all = [...services, ...extraLongDistance];
  const g = (group: ServiceCopy["group"]) => all.filter((s) => s.group === group);
  const specialist = g("Packing and specialist").filter((s) => !/packing|dismantl/.test(s.slug));
  const packing = g("Packing and specialist").filter((s) => /packing|dismantl/.test(s.slug));
  const storage = [storagePages[0], ...g("Storage"), ...g("Clearance and add ons")];
  const sections: HubSection[] = [
    { h2: "Luggage storage and delivery", eyebrow: "Our main service", lead: "Suitcases, backpacks, special items and business parcels collected from your door anywhere in London, stored safely and delivered where you need them.", body: tiles(luggagePages.filter((s) => !/heathrow|gatwick|stansted|luton|city-airport/.test(s.slug))) },
    { h2: "Airport luggage storage", eyebrow: "Airports", lead: "Bags collected from or delivered to all five London airports, for arrivals, departures and layovers.", body: tiles(luggagePages.filter((s) => /heathrow|gatwick|stansted|luton|city-airport/.test(s.slug))) },
    { h2: "Residential removals", eyebrow: "Home moves", lead: "Flats, houses and family homes moved across London and to anywhere in the UK.", body: tiles(g("Home moves")) },
    { h2: "Commercial and office removals", eyebrow: "Business moves", lead: "Offices, shops and studios moved around your working week.", body: tiles(g("Business moves")) },
    { h2: "Man and van", eyebrow: "Smaller moves", lead: "One or two movers and a van for small moves, single items and collections.", body: tiles(g("Man and van and furniture")) },
    { h2: "Packing and unpacking", eyebrow: "Packing", lead: "Fragile items or the whole home, packed with proper materials and labelled by room.", body: tiles(packing) },
    { h2: "Specialist and heavy items", eyebrow: "Specialist", lead: "Heavy, valuable and awkward items moved by crews with the right kit.", body: tiles(specialist) },
    { h2: "Storage and add ons", eyebrow: "Storage", lead: "Secure storage with collection and delivery, plus the extras that make a move easier.", body: tiles(storage) },
    {
      h2: "Not sure which service you need",
      eyebrow: "Ask us",
      dark: true,
      lead: (
        <>
          Tell us what you need stored, collected or moved, and we will recommend the right service and price. Or read our <Link href="/removal-prices-london">London removal prices guide</Link>.
        </>
      ),
      body: <Ctas dark />,
    },
  ];
  const items = [...all, ...luggagePages].filter((s) => !s.needsConfirm).map((s) => ({ name: s.name, path: s.slug }));
  return (
    <HubPage
      slug={SLUG}
      img="suitcases"
      title={
        <>
          <mark>Luggage storage</mark> and removal services in London
        </>
      }
      lead="Luggage storage with collection and delivery, airport bag transfers and left luggage, plus house and office removals, man and van, packing and storage. One London team and one clear price."
      sections={sections}
      items={items}
      faqs={{ fallbackCategories: ["Booking and planning"], min: 4, max: 6 }}
    />
  );
}
