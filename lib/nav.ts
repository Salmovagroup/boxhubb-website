import { areasIn, regions } from "@/content/areas";

export type RichLink = { href: string; label: string; note: string; icon: string };

export const whoWeAreMenu: { title: string; links: RichLink[] }[] = [
  {
    title: "About Boxhubb",
    links: [
      { href: "/who-we-are", label: "Our story", note: "A London luggage storage and removals team", icon: "box" },
      { href: "/reviews", label: "Customer reviews", note: "What London movers say about us", icon: "heart" },
      { href: "/insurance-and-guarantees", label: "Insurance and guarantees", note: "Cover on every move", icon: "shield" },
    ],
  },
  {
    title: "Moving guides",
    links: [
      { href: "/faqs", label: "FAQs", note: "Parking, packing, payment and more", icon: "chat" },
      { href: "/moving-checklist", label: "Moving checklist", note: "Week by week plan for your move", icon: "check" },
      { href: "/blog", label: "Moving blog", note: "Guides, costs and London tips", icon: "doc" },
    ],
  },
];

export const servicesMenu: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Luggage storage",
    links: [
      { href: "/luggage-storage-london", label: "Luggage storage" },
      { href: "/luggage-collection-and-delivery-london", label: "Luggage delivery" },
      { href: "/airport-luggage-storage-london", label: "Airport luggage" },
      { href: "/left-luggage-london", label: "Left luggage" },
      { href: "/long-term-luggage-storage-london", label: "Long term luggage" },
      { href: "/special-item-storage-london", label: "Bikes, golf and instruments" },
      { href: "/hotel-and-airbnb-luggage-storage-london", label: "Hotel and Airbnb guests" },
      { href: "/parcel-storage-london", label: "Parcels and business" },
    ],
  },
  {
    title: "Home moves",
    links: [
      { href: "/house-removals-london", label: "House removals" },
      { href: "/flat-removals-london", label: "Flat removals" },
      { href: "/small-removals-london", label: "Small removals" },
      { href: "/student-removals-london", label: "Student removals" },
      { href: "/same-day-removals-london", label: "Same day removals" },
      { href: "/long-distance-removals", label: "Long distance removals" },
      { href: "/elderly-and-downsizing-removals-london", label: "Downsizing removals" },
    ],
  },
  {
    title: "Business moves",
    links: [
      { href: "/office-removals-london", label: "Office removals" },
      { href: "/commercial-removals-london", label: "Commercial removals" },
      { href: "/it-relocation-london", label: "IT relocation" },
      { href: "/shop-removals-london", label: "Shop removals" },
      { href: "/weekend-and-evening-removals-london", label: "Weekend and evening moves" },
      { href: "/office-furniture-clearance-london", label: "Office clearance" },
    ],
  },
  {
    title: "Man and van",
    links: [
      { href: "/man-and-van-london", label: "Man and van" },
      { href: "/furniture-removals-london", label: "Furniture removals" },
      { href: "/single-item-removals-london", label: "Single item moves" },
      { href: "/ikea-collection-and-delivery-london", label: "IKEA and marketplace" },
      { href: "/heavy-item-removals-london", label: "Heavy items" },
      { href: "/piano-removals-london", label: "Piano removals" },
    ],
  },
  {
    title: "Packing and storage",
    links: [
      { href: "/packing-services-london", label: "Packing service" },
      { href: "/packing-materials-london", label: "Boxes and materials" },
      { href: "/furniture-dismantling-and-assembly-london", label: "Dismantling and assembly" },
      { href: "/storage-london", label: "Storage in London" },
      { href: "/storage-during-your-move", label: "Storage during your move" },
      { href: "/storage-by-the-box", label: "Storage by the box" },
    ],
  },
];

export const areasMenu = regions.map((r) => ({
  title: r.name,
  href: `/areas/${r.slug}`,
  links: areasIn(r.slug)
    .slice(0, 6)
    .map((a) => ({ href: `/areas/${a.slug}`, label: a.name, code: a.postcodes[0] })),
}));

export const sectorsMenu: { title: string; links: RichLink[] }[] = [
  {
    title: "Residential",
    links: [
      { href: "/sectors/homeowners-and-families", label: "Homeowners and families", note: "Full house moves, packed and placed", icon: "home" },
      { href: "/sectors/tenants-and-renters", label: "Tenants and renters", note: "Moves that fit your tenancy dates", icon: "key" },
      { href: "/sectors/landlords-and-letting-agents", label: "Landlords and letting agents", note: "Changeovers on tight deadlines", icon: "key" },
      { href: "/sectors/students-and-universities", label: "Students", note: "Halls, house shares and storage", icon: "cap" },
    ],
  },
  {
    title: "Business",
    links: [
      { href: "/hotel-and-airbnb-luggage-storage-london", label: "Hotels and Airbnb hosts", note: "Luggage storage for your guests", icon: "key" },
      { href: "/sectors/corporate-offices", label: "Corporate offices", note: "Minimal downtime, labelled by desk", icon: "office" },
      { href: "/sectors/retail-and-shops", label: "Retail and shops", note: "Stock and fixtures moved out of hours", icon: "shop" },
      { href: "/sectors/hospitality", label: "Hospitality", note: "Restaurants, bars and hotels", icon: "cup" },
    ],
  },
];

export const contactMenu: RichLink[][] = [
  [
    { href: "/contact", label: "Contact us", note: "Call, WhatsApp or email the team", icon: "phone" },
    { href: "/video-survey", label: "Book a video survey", note: "15 minutes on WhatsApp or Zoom", icon: "video" },
    { href: "/get-a-quote", label: "Get a free quote", note: "Takes about 60 seconds", icon: "pound" },
  ],
  [
    { href: "/luggage-collection-and-delivery-london", label: "Luggage delivery", note: "Collected and delivered across London", icon: "pin" },
    { href: "/removal-prices-london", label: "Removal prices", note: "What a London move costs", icon: "calc" },
    { href: "/insurance-and-guarantees", label: "Insurance", note: "What is covered on your move", icon: "shield" },
  ],
];
