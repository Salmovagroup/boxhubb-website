import Image from "next/image";
import Link from "next/link";
import { HubPage, type HubSection } from "@/components/pages/hub";
import { Icon } from "@/components/ui";
import { sectors, type Sector } from "@/content/sectors";
import { images } from "@/lib/images";
import { metaFor } from "@/lib/meta";

const SLUG = "/sectors";
export const metadata = metaFor(SLUG, { img: "office" });

const cards = (list: Sector[]) => (
  <div className="grid g4">
    {list.map((s, n) => (
      <Link key={s.slug} className={`who rv${n % 4 ? ` d${n % 4}` : ""}`} href={s.slug}>
        <Image src={images[s.img].src} alt="" width={1200} height={900} sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 300px" />
        <div>
          <b>{s.name}</b>
          <span>{s.card}</span>
          <em>
            Find out more <Icon name="arr" />
          </em>
        </div>
      </Link>
    ))}
  </div>
);

export default function Page() {
  const k = (kind: Sector["kind"]) => sectors.filter((s) => s.kind === kind);
  const sections: HubSection[] = [
    { h2: "Residential sectors", eyebrow: "Homes", lead: "Homeowners, renters, landlords, agents and students, each with a plan that fits their dates.", body: cards(k("Residential")) },
    { h2: "Business and commercial sectors", eyebrow: "Business", lead: "Offices, shops, restaurants and clinics moved with as little downtime as possible.", body: cards(k("Business")) },
    { h2: "Public sector and education", eyebrow: "Public sector", lead: "Schools, colleges and housing providers, planned around term dates and residents.", body: cards(k("Public sector and education")) },
    {
      h2: "How we plan sector moves",
      eyebrow: "Our process",
      body: (
        <div className="grid g3">
          {[
            ["Survey and plan", "We visit or video call, list everything that is moving and agree the timetable with one named contact."],
            ["Label and prepare", "Crates, labels and floor plans so every desk, room or unit goes to the right place."],
            ["Move and settle", "A uniformed crew moves out of hours where needed, rebuilds furniture and clears the packaging."],
          ].map(([h, p], i) => (
            <div key={h} className={`step rv${i ? ` d${i}` : ""}`}>
              <div className="n">{String(i + 1).padStart(2, "0")}</div>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      ),
    },
  ];
  return (
    <HubPage
      slug={SLUG}
      img="office"
      title={
        <>
          Removals tailored to <mark>your sector</mark>
        </>
      }
      lead="Every kind of customer moves differently. We plan around tenancy dates, trading hours, term times and patients, so your move fits the way you work."
      sections={sections.filter((s) => s.h2 !== "Public sector and education" || k("Public sector and education").length)}
      items={sectors.map((s) => ({ name: s.name, path: s.slug }))}
      faqs={{ fallbackCategories: ["Office and commercial"], min: 3, max: 5 }}
    />
  );
}
