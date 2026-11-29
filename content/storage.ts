import type { ServiceCopy } from "@/content/services";

/** Storage pages. Storage is a supporting service to removals, so these pages link back to the removal pages. */
export const storagePages: ServiceCopy[] = [
  {
    slug: "/storage-london",
    name: "Storage in London",
    icon: "key",
    img: "storage",
    group: "Storage",
    card: "Collection storage for homes and businesses, delivered back when you need it.",
    lead:
      "Boxhubb London offers storage with collection and delivery. We pick up your boxes or furniture from anywhere in London, store them in a secure, monitored facility and bring them back to your door when you ask. No van hire, no trips to a unit, no heavy lifting.",
    sections: {
      "How our storage works":
        "1. Tell us what you want to store, or book a quick video survey.\n2. We collect from your home or business at a time that suits you.\n3. Everything is logged and stored securely.\n4. Ask for some or all of it back and we deliver to your door.",
      "Storage options compared":
        "- [Storage by the box](/storage-by-the-box): for a few boxes, suitcases or small items. Pay per box.\n- [Container storage](/container-storage-london): for furniture and larger loads, stored in sealed containers.\n- [Storage during your move](/storage-during-your-move): for gaps between homes, linked to your removal.\n- [Business storage](/business-storage-london): for stock, archives and office furniture.",
      "Security and insurance":
        "Your belongings are kept in a monitored facility with controlled access, and every item is logged when it arrives. Ask us about insurance for stored goods.",
      "Areas we collect from":
        "We collect from every London borough. See storage in [Central](/storage-central-london), [North](/storage-north-london), [South](/storage-south-london), [East](/storage-east-london) and [West London](/storage-west-london).",
    },
  },
  {
    slug: "/self-storage-london",
    name: "Self storage alternative",
    icon: "key",
    img: "storage",
    group: "Storage",
    card: "Compare self storage units with storage that is collected for you.",
    lead:
      "Self storage means renting a unit, hiring a van and doing the carrying yourself. Collection storage means we do all of that for you. This page compares the two so you can choose the right option for your things and your budget.",
    sections: {
      "Self storage vs collection storage":
        "With self storage you rent a unit by size, move your things in yourself and visit when you need something. With collection storage, Boxhubb London collects, stores and delivers for you, and you pay for the space you actually use. Self storage suits people who need regular access. Collection storage suits people who want to store and forget, or who do not drive.",
      "Cost comparison":
        "When comparing prices, add the hidden costs of self storage: van hire, fuel, parking, the Congestion Charge in central areas and your own time. A small amount of storage is often cheaper by the box than renting a whole unit.",
      "How it works":
        "1. Book a collection.\n2. We pack and load, or collect what you have packed.\n3. We store your items in a monitored facility.\n4. We deliver them back when you ask.",
      "What you can store":
        "Furniture, boxes, suitcases, sports kit, documents and household items. We cannot store food, liquids, flammable or hazardous goods, or valuables such as cash and jewellery.",
      "Getting items back":
        "Ask for one box, one item or everything. We deliver to any London address, or anywhere in the UK on request.",
    },
    needsConfirm: "Confirm Boxhubb's storage model (collection storage, not walk in units) is described correctly.",
  },
  {
    slug: "/container-storage-london",
    name: "Container storage",
    icon: "box",
    img: "storage",
    group: "Storage",
    card: "Furniture and larger loads stored in sealed containers.",
    lead:
      "Container storage is a simple way to store furniture and larger loads. Your belongings are loaded into a storage container, sealed and kept in a secure facility until you need them back.",
    sections: {
      "How container storage works":
        "We collect your items, wrap the furniture and load everything into a container. The container is sealed and stored. When you need your things, we deliver the contents to your door.",
      "Container sizes and what fits":
        "Container sizes vary between providers. As a rough guide, one standard container holds the contents of a small room or a one bed flat with little furniture. We will tell you how many containers you need after a quick survey.",
      "Prices per week":
        "Container storage is priced by the number of containers and how long you store them, plus collection and delivery. Your quote shows the weekly or monthly price clearly.",
      "Security":
        "Containers are sealed and kept in a monitored facility with controlled access.",
      "Collection and delivery":
        "We collect from anywhere in London and deliver back to any London address, or anywhere in the UK on request.",
    },
    needsConfirm: "Confirm Boxhubb's container sizes and prices.",
  },
  {
    slug: "/short-term-storage-london",
    name: "Short term storage",
    icon: "clock",
    img: "storage",
    group: "Storage",
    card: "Storage for days or weeks between homes, during works or while travelling.",
    lead:
      "Short term storage covers the gaps: a week between completions, a month while the decorators are in, or a summer between tenancies. Boxhubb London collects, stores and delivers, so you do not have to.",
    sections: {
      "When short term storage helps":
        "- Your completion dates do not line up.\n- Your new home is not ready.\n- You are renovating or decorating.\n- You are between tenancies or travelling for a few weeks.\n- You are staging a home for sale.",
      "Minimum terms":
        "Ask us about the minimum storage period when you book. Most short term customers store for anything from a week to a few months.",
      "Collection and delivery":
        "Storage can be added to your removal, so your belongings go straight from your old home into storage and then to your new home.",
      "Moving into your new home":
        "When you are ready, we deliver everything and place furniture room by room. See [storage during your move](/storage-during-your-move).",
    },
  },
  {
    slug: "/long-term-storage-london",
    name: "Long term storage",
    icon: "cal",
    img: "storage",
    group: "Storage",
    card: "Months or years of secure storage, with items returned when you ask.",
    lead:
      "Long term storage is for things you want to keep but do not need right now: family furniture, belongings while you work abroad, or a home's contents during a long renovation. Boxhubb London stores them safely and brings them back when you are ready.",
    sections: {
      "Who uses long term storage":
        "People working or travelling abroad, families between homes, students between degrees, people downsizing and businesses storing archives.",
      "Protecting items over time":
        "Furniture is wrapped before storage. Mattresses and sofas go into covers. We recommend clean, dry items and strong boxes, and avoid plastic bags around wooden furniture.",
      "Long term prices and discounts":
        "Ask us about prices for longer terms when you request a quote.",
      "Access and returns":
        "You can ask for single items back at any time, or everything at once. We deliver anywhere in London, or anywhere in the UK on request.",
    },
    needsConfirm: "Confirm long term discounts and whether storage is climate controlled.",
  },
  {
    slug: "/furniture-storage-london",
    name: "Furniture storage",
    icon: "sofa",
    img: "storage",
    group: "Storage",
    card: "Sofas, beds, wardrobes and tables wrapped, stored and returned.",
    lead:
      "Furniture storage keeps your sofas, beds, tables and wardrobes safe while you move, renovate or travel. Boxhubb London dismantles, wraps, collects and stores your furniture, then rebuilds it when it comes home.",
    sections: {
      "How we protect furniture":
        "Every piece is wrapped in blankets and stretch wrap. Mattresses and sofas go into covers. Glass and mirrors are packed in picture boxes.",
      "Dismantling and wrapping":
        "Beds, wardrobes and tables are dismantled so they store safely, with all fixings bagged and labelled. See [dismantling and assembly](/furniture-dismantling-and-assembly-london).",
      "Storage prices":
        "Furniture storage is priced by the space your items take up and how long you store them, plus collection and delivery.",
      "Collection and delivery":
        "We collect from anywhere in London and deliver back to any London address, or anywhere in the UK on request.",
    },
  },
  {
    slug: "/household-storage-london",
    name: "Household storage",
    icon: "home",
    img: "storage",
    group: "Storage",
    card: "Clear space at home by storing seasonal and spare items.",
    lead:
      "London homes are short on cupboards. Household storage with Boxhubb London lets you clear space by storing seasonal items, spare furniture, toys and keepsakes, with everything collected and delivered for you.",
    sections: {
      "Decluttering with storage":
        "Storage is a good halfway step when decluttering. Store what you are unsure about for a few months, and if you have not missed it, sell or donate it.",
      "What households store":
        "Winter clothes, Christmas decorations, camping gear, toys, baby equipment, spare bedding, books and furniture.",
      "Box or container storage":
        "For a few items, [storage by the box](/storage-by-the-box) is usually the best value. For furniture, [container storage](/container-storage-london) is better.",
      "Prices":
        "You pay for the boxes or space you use, plus collection and delivery. Your quote shows the monthly price.",
    },
  },
  {
    slug: "/storage-during-renovation-london",
    name: "Storage during renovation",
    icon: "tool",
    img: "storage",
    group: "Storage",
    card: "Protect furniture from dust and damage while builders are in.",
    lead:
      "Building work and furniture do not mix. Boxhubb London moves your furniture and belongings out before the builders arrive, stores them safely and brings them back when the dust has settled.",
    sections: {
      "Why move items out during building work":
        "Dust gets into everything, paint gets splashed and heavy tools get dropped. Moving furniture out protects it and gives your builders space to work, which can make the job quicker.",
      "How long renovations take":
        "Kitchen and bathroom refits often take a few weeks, while extensions and full refurbishments can take several months. Building work often runs late, so flexible storage terms help.",
      "Flexible storage terms":
        "Extend your storage if the work overruns, or ask for some items back early.",
      "Collection and return":
        "We collect before work starts, store everything and deliver back when you are ready, placing furniture room by room.",
    },
  },
  {
    slug: "/student-storage-london",
    name: "Student storage",
    icon: "cap",
    img: "storage",
    group: "Storage",
    card: "Summer storage for students, collected from halls and house shares.",
    lead:
      "Student storage with Boxhubb London means you do not have to drag everything home for the summer. We collect your boxes and suitcases from halls or your house share, store them and deliver them to your new address next term.",
    sections: {
      "How student storage works":
        "1. Book online and choose how many boxes you need.\n2. Pack your things in our boxes or your own.\n3. We collect from your halls or house.\n4. We deliver to your new address when term starts.",
      "Summer storage dates":
        "The busiest weeks are the end of the summer term and the start of the autumn term. Book early to get the collection date you want.",
      "Prices per box":
        "You pay per box or suitcase, per month, plus collection and delivery. Sharing a booking with friends can reduce the cost.",
      "Universities and halls we collect from":
        "We collect from halls and student houses across London. Tell us your halls when you book so we can check their access rules. See [student removals](/student-removals-london) too.",
    },
  },
  {
    slug: "/document-storage-london",
    name: "Document storage",
    icon: "doc",
    img: "storage",
    group: "Storage",
    card: "Business records stored securely, indexed and retrieved on request.",
    lead:
      "Boxhubb London stores business records and archive boxes securely, so you can free up office space and still get any file back when you need it. Every box is logged on collection.",
    sections: {
      "Records we store":
        "Financial records, HR files, client files, contracts, legal documents and general archives.",
      "Indexing and retrieval":
        "Each archive box is labelled and logged. Ask for one box or several and we deliver them to your office.",
      "Security and GDPR":
        "Businesses must keep personal data secure under UK GDPR. Records are stored in a monitored facility with controlled access. The [Information Commissioner's Office](https://ico.org.uk/for-organisations/) has guidance on storing and keeping records.",
      "Retention and shredding":
        "When records reach the end of their retention period, they can be securely shredded and a certificate provided.",
      "Prices":
        "Document storage is priced per box per month, plus collection and retrieval.",
    },
    needsConfirm: "Confirm retrieval and secure shredding service.",
  },
  {
    slug: "/storage-while-abroad-london",
    name: "Storage while abroad",
    icon: "key",
    img: "storage",
    group: "Storage",
    card: "Store your belongings while you work or travel overseas.",
    lead:
      "Working abroad, travelling or taking a gap year? Boxhubb London stores your belongings safely while you are away and delivers them to any UK address when you come back.",
    sections: {
      "Who uses it":
        "Professionals on overseas contracts, people taking a career break, students studying abroad and families renting out their London home.",
      "Long term storage options":
        "Store a few boxes or a whole home. See [long term storage](/long-term-storage-london).",
      "Managing storage from abroad":
        "Contact us by email or WhatsApp from anywhere to ask for an item to be sent to a UK address or to extend your storage.",
      "Return delivery anywhere in the UK":
        "When you return, we deliver to London or any UK address. If you are moving to a new city, we can deliver straight there.",
    },
  },
];

export const storageBySlug = new Map(storagePages.map((s) => [s.slug, s]));
