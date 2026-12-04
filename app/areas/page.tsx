import Link from "next/link";
import { HubPage, type HubSection } from "@/components/pages/hub";
import { PostcodeChecker } from "@/components/PostcodeChecker";
import { Icon } from "@/components/ui";
import { areas, areasIn, regions } from "@/content/areas";
import { routes } from "@/content/routes";
import { metaFor } from "@/lib/meta";

const SLUG = "/areas";
export const metadata = metaFor(SLUG, { img: "van" });

export default function Page() {
  const sections: HubSection[] = [
    {
      h2: "Check your postcode",
      eyebrow: "Postcodes we cover",
      lead: "We cover every London postcode and move people to anywhere in the UK. Enter yours to find your local page.",
      body: <PostcodeChecker areas={areas.map((a) => ({ slug: a.slug, name: a.name, postcodes: a.postcodes }))} />,
    },
    ...regions.map<HubSection>((r) => ({
      h2: r.name,
      eyebrow: `${r.postcodes} postcodes`,
      lead: r.intro,
      body: (
        <>
          <div className="areas rv">
            {areasIn(r.slug).map((a) => (
              <Link key={a.slug} className="area" href={`/areas/${a.slug}`}>
                <Icon name="pin" />
                {a.name}
                <small>{a.postcodes[0]}</small>
              </Link>
            ))}
          </div>
          <div className="row rv" style={{ marginTop: 22 }}>
            <Link className="btn btn-dark btn-sm" href={`/areas/${r.slug}`}>
              Removals in {r.name}
              <Icon name="arr" className="arr" />
            </Link>
          </div>
        </>
      ),
    })),
    {
      h2: "Moving out of London",
      eyebrow: "Nationwide",
      dark: true,
      lead: "We move homes from any London postcode to anywhere in England, Scotland and Wales, with the same crew door to door.",
      body: (
        <>
          <div className="cities rv">
            {routes.map((r) => (
              <Link key={r.slug} href={r.slug} style={{ padding: "10px 16px", border: "1px solid rgba(255,255,255,.2)", borderRadius: 999, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
                London to {r.city}
              </Link>
            ))}
          </div>
          <div className="row rv" style={{ marginTop: 26 }}>
            <Link className="btn btn-lime shine" href="/long-distance-removals">
              Long distance removals
              <Icon name="arr" className="arr" />
            </Link>
          </div>
        </>
      ),
    },
  ];
  return (
    <HubPage
      slug={SLUG}
      img="van"
      title={
        <>
          Removals in <mark>your part of London</mark>
        </>
      }
      lead="Local crews across all 32 London boroughs and the City, who know the parking rules, red routes and building managers in your area."
      sections={sections}
      items={[...regions.map((r) => ({ name: r.name, path: `/areas/${r.slug}` })), ...areas.map((a) => ({ name: a.name, path: `/areas/${a.slug}` }))]}
      faqs={{ fallbackCategories: ["Areas and coverage"], min: 4, max: 6 }}
      ctaImg="sofa"
    />
  );
}
