/** Sector pages. Case studies are added only when Boxhubb supplies a real job (see CONTENT-TO-CONFIRM.md). */
export type Sector = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  img: "house" | "office" | "longDistance" | "packing" | "manVan" | "flat" | "storage" | "fineArt" | "team" | "hero";
  kind: "Residential" | "Business" | "Public sector and education";
  card: string;
  help: string;
  services: string[];
  planning: string[];
  why: string;
};

export const sectors: Sector[] = [
  {
    slug: "/sectors/homeowners-and-families",
    name: "Homeowners and families",
    short: "Homeowners",
    icon: "home",
    img: "house",
    kind: "Residential",
    card: "Full house moves planned around school runs, pets and completion day.",
    help:
      "Moving a family home is about more than boxes. We plan around completion times, school runs, pets and work, and we place every piece of furniture where you want it so the children's rooms are ready on the first night.",
    services: ["/house-removals-london", "/packing-services-london", "/storage-during-your-move", "/furniture-dismantling-and-assembly-london", "/long-distance-removals"],
    planning: [
      "Book as soon as you have a likely completion date, then confirm once contracts are exchanged.",
      "Use a free video survey so your fixed price is based on what you actually own.",
      "Pack a first night box for each family member with bedding, chargers and a favourite toy.",
      "Ask us about storage if completion dates do not line up.",
    ],
    why: "Families choose Boxhubb for one fixed price, a crew that treats their home with care, and the option to pack, store and move in one plan.",
  },
  {
    slug: "/sectors/tenants-and-renters",
    name: "Tenants and renters",
    short: "Renters",
    icon: "key",
    img: "flat",
    kind: "Residential",
    card: "Quick, affordable moves that fit tenancy end dates and tight budgets.",
    help:
      "Renters often move at short notice, with tight end dates and limited budgets. We help you move out on time, protect the property on the way out so your deposit is safe, and move you into your next home without fuss.",
    services: ["/flat-removals-london", "/man-and-van-london", "/end-of-tenancy-removals-london", "/small-removals-london", "/storage-by-the-box"],
    planning: [
      "Check your tenancy end date and the check out time with your agent.",
      "Book your move and end of tenancy cleaning for the same day.",
      "Photograph every room once it is empty, for your deposit.",
      "Store anything that will not fit in your next home.",
    ],
    why: "Tenants choose Boxhubb for clear prices, flexible man and van options and crews who are careful with walls, floors and doors.",
  },
  {
    slug: "/sectors/landlords-and-letting-agents",
    name: "Landlords and letting agents",
    short: "Landlords",
    icon: "key",
    img: "flat",
    kind: "Residential",
    card: "Tenancy changeovers, furniture moves and clearance on tight deadlines.",
    help:
      "Void periods cost money. We help landlords and letting agents turn properties around fast, moving furniture in and out, clearing what tenants leave behind and storing furniture between lets.",
    services: ["/end-of-tenancy-removals-london", "/house-clearance-london", "/furniture-removals-london", "/furniture-storage-london", "/ikea-collection-and-delivery-london"],
    planning: [
      "Send us the check out date and access details as early as possible.",
      "Tell us what stays, what goes to storage and what needs clearing.",
      "Book cleaning to start once the clearance is finished.",
      "We can collect keys from your office and return them after the job.",
    ],
    why: "Landlords and agents choose Boxhubb for fast turnarounds, one contact for removals, clearance and storage, and clear invoices.",
  },
  {
    slug: "/sectors/estate-agents-and-conveyancers",
    name: "Estate agents and conveyancers",
    short: "Estate agents",
    icon: "doc",
    img: "house",
    kind: "Residential",
    card: "A reliable removals partner to recommend to buyers and sellers.",
    help:
      "Completion day only goes smoothly if the removal does. We work with estate agents and conveyancers to give their clients a reliable, fully planned move, with storage on standby if completion is delayed.",
    services: ["/house-removals-london", "/storage-during-your-move", "/packing-services-london", "/video-survey"],
    planning: [
      "Introduce us to your client once an offer is accepted, so we can survey early.",
      "We keep the client updated as exchange and completion dates change.",
      "If keys are released late, we can hold the load overnight or move it into storage.",
    ],
    why: "Agents and conveyancers choose Boxhubb because their clients get one fixed price and a calm completion day, which reflects well on them.",
  },
  {
    slug: "/sectors/students-and-universities",
    name: "Students and universities",
    short: "Students",
    icon: "cap",
    img: "manVan",
    kind: "Residential",
    card: "Halls, house shares and summer storage at student friendly prices.",
    help:
      "Students move often and usually on a budget. We help them move into halls, between house shares and home again, and we store their things over the summer.",
    services: ["/student-removals-london", "/student-storage-london", "/storage-by-the-box", "/man-and-van-london"],
    planning: [
      "Book early for June and September, the busiest months.",
      "Share a van slot with housemates to cut the cost.",
      "Store your things over the summer instead of taking them home.",
    ],
    why: "Students choose Boxhubb for small van slots, storage by the box and a simple online booking.",
  },
  {
    slug: "/sectors/corporate-offices",
    name: "Corporate offices",
    short: "Offices",
    icon: "office",
    img: "office",
    kind: "Business",
    card: "Office relocations with a move manager and minimal downtime.",
    help:
      "Office moves need to happen without losing working days. We plan your relocation with a dedicated move manager, label every crate to its new desk and move over evenings or weekends.",
    services: ["/office-removals-london", "/it-relocation-london", "/office-furniture-clearance-london", "/business-storage-london", "/weekend-and-evening-removals-london"],
    planning: [
      "Start planning three to six months before your lease ends.",
      "Agree a floor plan and desk numbers for the new office.",
      "Book IT shutdown and reconnection with your provider.",
      "Tell staff what to pack and when.",
    ],
    why: "Businesses choose Boxhubb for out of hours moves, one point of contact and a clear fixed price.",
  },
  {
    slug: "/sectors/retail-and-shops",
    name: "Retail and shops",
    short: "Retail",
    icon: "shop",
    img: "office",
    kind: "Business",
    card: "Stock, fixtures and displays moved overnight so trading continues.",
    help:
      "Retailers cannot afford to close for long. We move shops overnight or on Sundays, handle stock and display pieces with care and store overflow stock when needed.",
    services: ["/shop-removals-london", "/business-storage-london", "/commercial-removals-london"],
    planning: [
      "Pick a quiet trading day and plan to reopen the next morning.",
      "Label stock by category so it can go straight onto shelves.",
      "Agree loading times with both landlords.",
    ],
    why: "Retailers choose Boxhubb for out of hours crews and careful handling of stock and fixtures.",
  },
  {
    slug: "/sectors/hospitality",
    name: "Hospitality",
    short: "Hospitality",
    icon: "cup",
    img: "office",
    kind: "Business",
    card: "Restaurants, bars and hotels moved and refitted out of hours.",
    help:
      "Restaurants, bars, cafes and hotels need moves that fit around service. We move furniture, fixtures and equipment overnight or between services, and store spare stock and furniture during refits.",
    services: ["/commercial-removals-london", "/furniture-storage-london", "/heavy-item-removals-london", "/office-furniture-clearance-london"],
    planning: [
      "Kitchen equipment must be disconnected by a qualified engineer before we move it.",
      "Plan refits around quieter trading days.",
      "Store spare furniture during refurbishment rather than stacking it on site.",
    ],
    why: "Hospitality businesses choose Boxhubb for overnight working and a crew that respects their premises.",
  },
  {
    slug: "/sectors/healthcare-and-clinics",
    name: "Healthcare and clinics",
    short: "Healthcare",
    icon: "cross",
    img: "office",
    kind: "Public sector and education",
    card: "Clinics, practices and consulting rooms moved with care and confidentiality.",
    help:
      "Clinics, dental practices and consulting rooms need careful, confidential moves. We move furniture, files and equipment out of hours so appointments are not affected, and work alongside equipment suppliers for anything specialist.",
    services: ["/commercial-removals-london", "/document-storage-london", "/it-relocation-london", "/weekend-and-evening-removals-london"],
    planning: [
      "Medical and dental equipment should be decommissioned and recommissioned by the supplier.",
      "Patient records move in sealed, numbered crates.",
      "Plan the move for a weekend or bank holiday to protect appointment times.",
    ],
    why: "Practices choose Boxhubb for confidential handling, out of hours moves and careful crews.",
  },
  {
    slug: "/sectors/schools-and-education",
    name: "Schools and education",
    short: "Schools",
    icon: "cap",
    img: "office",
    kind: "Public sector and education",
    card: "Classrooms and offices moved during school holidays.",
    help:
      "Schools, nurseries and colleges usually move during the holidays. We relocate classrooms, offices, libraries and equipment between terms, with crews who work safely on school sites.",
    services: ["/commercial-removals-london", "/office-furniture-clearance-london", "/business-storage-london", "/it-relocation-london"],
    planning: [
      "Book early for the summer holidays, the busiest time for school moves.",
      "Label furniture and boxes by classroom.",
      "Store furniture during building works rather than moving it twice.",
    ],
    why: "Schools choose Boxhubb for holiday scheduling, careful crews and storage during works.",
  },
  {
    slug: "/sectors/property-developers-and-housing",
    name: "Property developers and housing",
    short: "Developers",
    icon: "flat",
    img: "flat",
    kind: "Business",
    card: "Show home dressing, furniture installs and resident moves.",
    help:
      "Developers and housing providers need reliable partners for show homes, furniture packs and resident moves. We deliver and install furniture, move residents between properties and store furniture between projects.",
    services: ["/furniture-removals-london", "/furniture-dismantling-and-assembly-london", "/furniture-storage-london", "/house-clearance-london"],
    planning: [
      "Share site access rules, delivery slots and induction requirements early.",
      "Furniture packs can be built off site and installed in a single visit.",
      "Store furniture between show homes to save buying new.",
    ],
    why: "Developers choose Boxhubb for reliable delivery slots, tidy installation and storage between projects.",
  },
];

export const sectorBySlug = new Map(sectors.map((s) => [s.slug, s]));
