import { absoluteUrl, site } from "@/lib/site";
import type { Faq } from "@/lib/content";

const BUSINESS_ID = `${site.url}/#business`;

export function businessSchema() {
  const s: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["SelfStorage", "MovingCompany"],
    "@id": BUSINESS_ID,
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/images/boxhubb-logo.png"),
    image: absoluteUrl("/images/boxhubb-movers-greeting-customer-london-townhouse.webp"),
    description: site.description,
    telephone: site.phone.e164,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetSchema,
      addressLocality: site.address.city,
      postalCode: site.address.postcode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapUrl,
    areaServed: { "@type": "City", name: "London" },
    priceRange: "££",
    knowsAbout: ["Luggage storage", "Luggage collection and delivery", "Airport luggage storage", "Left luggage", "House removals", "Office removals", "Storage"],
  };
  if (site.openingHoursSpec)
    s.openingHoursSpecification = site.openingHoursSpec.map((o) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: o.days, opens: o.opens, closes: o.closes }));
  if (site.social.length) s.sameAs = site.social.map((x) => x.url);
  if (site.claims.rating)
    s.aggregateRating = { "@type": "AggregateRating", ratingValue: site.claims.rating.value, reviewCount: site.claims.rating.count };
  return s;
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-GB",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; area?: string | string[]; postcode?: string; audience?: string; serviceType?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType ?? opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": BUSINESS_ID },
    areaServed: opts.area
      ? (Array.isArray(opts.area) ? opts.area : [opts.area]).map((a) => ({
          "@type": "Place",
          name: a,
          ...(opts.postcode ? { address: { "@type": "PostalAddress", postalCode: opts.postcode, addressCountry: "GB" } } : {}),
        }))
      : { "@type": "City", name: "London" },
    ...(opts.audience ? { audience: { "@type": "Audience", audienceType: opts.audience } } : {}),
  };
}

export function faqSchema(items: Pick<Faq, "q" | "a">[]) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function webPageSchema(opts: { type?: string; name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    inLanguage: "en-GB",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": BUSINESS_ID },
  };
}

export function articleSchema(opts: { title: string; description: string; path: string; image: string; published: string; modified: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.path),
    mainEntityOfPage: absoluteUrl(opts.path),
    image: absoluteUrl(opts.image),
    datePublished: opts.published,
    dateModified: opts.modified,
    inLanguage: "en-GB",
    author: { "@type": "Organization", name: `${site.name} removals team`, url: absoluteUrl("/who-we-are") },
    publisher: { "@id": BUSINESS_ID },
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
  };
}
