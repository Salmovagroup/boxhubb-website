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
export const metadata = metaFor(SLUG, { img: "sofa" });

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
    { h2: "Residential removals", eyebrow: "Home moves", lead: "Flats, houses and family homes moved across London and to anywhere in the UK.", body: tiles(g("Home moves")) },
    { h2: "Commercial and office removals", eyebrow: "Business moves", lead: "Offices, shops and studios moved around your working week.", body: tiles(g("Business moves")) },
    { h2: "Man and van", eyebrow: "Smaller moves", lead: "One or two movers and a van for small moves, single items and collections.", body: tiles(g("Man and van and furniture")) },
    { h2: "Packing and unpacking", eyebrow: "Packing", lead: "Fragile items or the whole home, packed with proper materials and labelled by room.", body: tiles(packing) },
    { h2: "Specialist and heavy items", eyebrow: "Specialist", lead: "Heavy, valuable and awkward items moved by crews with the right kit.", body: tiles(specialist) },
    { h2: "Luggage storage and delivery", eyebrow: "Luggage and parcels", lead: "Suitcases, airport bags, special items and business parcels collected from your door, stored safely and delivered where you need them.", body: tiles(luggagePages.filter((s) => !/heathrow|gatwick|stansted|luton|city-airport/.test(s.slug))) },
    { h2: "Storage and add ons", eyebrow: "Storage", lead: "Secure storage with collection and delivery, plus the extras that make a move easier.", body: tiles(storage) },
    {
      h2: "Not sure which service you need",
      eyebrow: "Ask us",
      dark: true,
      lead: (
        <>
          Tell us what you are moving and where, and we will recommend the right crew, van and price. Or read our <Link href="/removal-prices-london">London removal prices guide</Link>.
        </>
      ),
      body: <Ctas dark />,
    },
  ];
  const items = [...all, ...luggagePages].filter((s) => !s.needsConfirm).map((s) => ({ name: s.name, path: s.slug }));
  return (
    <HubPage
      slug={SLUG}
      img="sofa"
      title={
        <>
          <mark>Removal services</mark> across London
        </>
      }
      lead="House and flat removals, office moves, man and van, packing, storage and luggage services. One London team, one fixed price, and every move fully insured."
      sections={sections}
      items={items}
      faqs={{ fallbackCategories: ["Booking and planning"], min: 4, max: 6 }}
    />
  );
}
