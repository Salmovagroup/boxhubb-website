/**
 * Business details used across the whole site (header, footer, schema, forms).
 * Keep name, address and phone (NAP) identical to the Google Business Profile.
 *
 * Anything marked `confirm: true` in `pendingFacts` still needs Boxhubb to confirm it
 * before go live. See CONTENT-TO-CONFIRM.md.
 */
export const site = {
  name: "Boxhubb London",
  legalName: "Boxhubb Ltd",
  companyNumber: "16780868", // Registered in England and Wales
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.boxhubb.com").replace(/\/$/, ""),
  tagline: "London luggage storage, collected from your door",
  description:
    "Boxhubb London collects, stores and delivers luggage across London and to all five London airports, and moves homes and offices too: removals, man and van, packing and storage.",
  phone: {
    display: "07909 930555", // matches the approved design. TO CONFIRM: one main number for the whole site
    href: "tel:+447909930555",
    e164: "+447909930555",
  },
  // WhatsApp number (changed to the main number 07909 930555 on 11 Dec 2026 at the owner's request)
  whatsapp: {
    href: "https://wa.me/447909930555",
    display: "07909 930555",
  },
  email: "info@boxhubb.com",
  address: {
    street: "71 to 75 Shelton Street",
    streetSchema: "71-75 Shelton Street",
    locality: "Covent Garden",
    city: "London",
    postcode: "WC2H 9JQ",
    country: "GB",
  },
  geo: { lat: 51.5145, lng: -0.1235 },
  mapUrl: "https://maps.app.goo.gl/aWAED9WcoCzKhTou6",
  // The current boxhubb.com promises 24/7 customer support. TO CONFIRM: office and moving hours.
  hours: "24/7 customer support by phone and WhatsApp",
  openingHoursSpec: null as null | { days: string[]; opens: string; closes: string }[],
  crmUrl: process.env.NEXT_PUBLIC_CRM_URL || "/crm/",
  social: [] as { name: string; url: string }[], // TO CONFIRM: Facebook, Instagram, LinkedIn, Google Business Profile URLs
  // Claims taken from the current boxhubb.com. Boxhubb must confirm each before launch (contract clause 7.2).
  claims: {
    customers: "500+",
    rating: null as null | { value: number; count: number }, // Fill in from Google Business Profile once linked
  },
};

export const contentReviewed = "29 November 2026";

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) return path;
  return `${site.url}${path === "/" ? "" : path}`;
}
