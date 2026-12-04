import Image from "next/image";
import Link from "next/link";
import { areaBySlug } from "@/content/areas";
import { Icon } from "@/components/ui";
import { site } from "@/lib/site";

const cols: { title: string; links: [string, string][] }[] = [
  {
    title: "Luggage storage",
    links: [
      ["/luggage-storage-london", "Luggage storage London"],
      ["/luggage-collection-and-delivery-london", "Luggage collection and delivery"],
      ["/airport-luggage-storage-london", "Airport luggage storage"],
      ["/heathrow-luggage-storage", "Heathrow luggage storage"],
      ["/gatwick-luggage-storage", "Gatwick luggage storage"],
      ["/left-luggage-london", "Left luggage"],
      ["/hotel-and-airbnb-luggage-storage-london", "Hotel and Airbnb guests"],
    ],
  },
  {
    title: "Removals",
    links: [
      ["/house-removals-london", "House removals"],
      ["/flat-removals-london", "Flat removals"],
      ["/man-and-van-london", "Man and van"],
      ["/furniture-removals-london", "Furniture removals"],
      ["/long-distance-removals", "Long distance removals"],
      ["/services", "All services"],
    ],
  },
  {
    title: "Business and storage",
    links: [
      ["/office-removals-london", "Office removals"],
      ["/commercial-removals-london", "Commercial removals"],
      ["/packing-services-london", "Packing service"],
      ["/storage-london", "Storage in London"],
      ["/storage-during-your-move", "Storage during your move"],
      ["/storage-by-the-box", "Storage by the box"],
      ["/sectors", "Sectors we serve"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/who-we-are", "Who We Are"],
      ["/reviews", "Reviews"],
      ["/insurance-and-guarantees", "Insurance and guarantees"],
      ["/removal-prices-london", "Removal prices"],
      ["/faqs", "FAQs"],
      ["/blog", "Moving blog"],
      ["/contact", "Contact Us"],
      ["/get-a-quote", "Free Quote"],
    ],
  },
];

const AREAS = ["westminster", "kensington", "chelsea", "camden", "islington", "hackney", "shoreditch", "canary-wharf", "greenwich", "stratford", "clapham", "battersea", "wandsworth", "wimbledon", "richmond", "fulham", "hammersmith", "ealing", "hampstead", "croydon"];

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-g">
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Link href="/" aria-label={`${site.name} home`}>
              <Image src="/images/boxhubb-logo-white.png" alt={`${site.legalName} Storage and Removals`} width={230} height={50} style={{ width: 230, height: "auto" }} />
            </Link>
            <p style={{ fontSize: 14.5, color: "var(--mutedD)", maxWidth: 320 }}>Luggage storage with collection and delivery across London and all five London airports, plus removals and storage for homes and businesses.</p>
            <div className="ft-c">
              <a href={site.phone.href}>
                <Icon name="phone" />
                {site.phone.display}
              </a>
              <a href={site.whatsapp.href} target="_blank" rel="noopener">
                <Icon name="chat" />
                WhatsApp {site.whatsapp.display}
              </a>
              <a href={`mailto:${site.email}`}>
                <Icon name="mail" />
                {site.email}
              </a>
              <a href={site.mapUrl} target="_blank" rel="noopener">
                <Icon name="pin" />
                {site.address.streetSchema}, {site.address.locality}, {site.address.city} {site.address.postcode}
              </a>
            </div>
            {site.social.length ? (
              <div className="soc">
                {site.social.map((s) => (
                  <a key={s.url} href={s.url} target="_blank" rel="noopener" aria-label={s.name} title={s.name}>
                    <Icon name="globe" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2>{c.title}</h2>
              {c.links.map(([href, label]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
          <nav aria-label="Account">
            <h2>Customers</h2>
            <a href={site.crmUrl} rel="nofollow">
              Customer login
            </a>
            <Link href="/video-survey">Book a video survey</Link>
            <Link href="/moving-checklist">Moving checklist</Link>
            <Link href="/parking-suspension-for-removals-london">Parking suspensions</Link>
          </nav>
        </div>
        <nav className="ft-a" aria-label="Areas we serve">
          <h2>Areas we serve</h2>
          <div>
            {AREAS.map((s) => areaBySlug.get(s)).filter(Boolean).map((a) => (
              <Link key={a!.slug} href={`/areas/${a!.slug}`}>
                {a!.name}
              </Link>
            ))}
            <Link href="/areas" style={{ color: "var(--lime)", fontWeight: 700 }}>
              All areas and nationwide →
            </Link>
          </div>
        </nav>
        <div className="ft-b">
          <span>
            © {new Date().getFullYear()} {site.legalName}. Registered in England and Wales, company no. {site.companyNumber}.
          </span>
          <span>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-and-conditions">Terms</Link>
            <Link href="/cookie-policy">Cookies</Link>
            <Link href="/sitemap">Sitemap</Link>
          </span>
          <span className="ft-credit">
            Created &amp; SEO by{" "}
            <a href="https://salmovatech.com" target="_blank" rel="noopener">
              Salmova Group
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
