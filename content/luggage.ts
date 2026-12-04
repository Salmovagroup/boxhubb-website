import type { ServiceCopy } from "@/content/services";

/**
 * Luggage storage and delivery pages (added December 2026 as main services).
 * Each page targets one search intent so the pages do not compete with each other or with the household storage pages:
 * luggage storage (bag types), collection and delivery, airports (hub plus one page per airport), left luggage (hours and days),
 * long term luggage, special items, parcels for businesses, and hotels and Airbnb hosts.
 * Section keys match the H2 outline in the page plan sheet. "### " lines are H3 sub headings.
 */

const GOV_HAND = { label: "GOV.UK: Hand luggage restrictions at UK airports", url: "https://www.gov.uk/hand-luggage-restrictions" };
const GOV_HOLD = { label: "GOV.UK: Hold baggage rules", url: "https://www.gov.uk/hand-luggage-restrictions/hold-baggage" };
const GOV_SPORTS = { label: "GOV.UK: Sports equipment in luggage", url: "https://www.gov.uk/hand-luggage-restrictions/sports-equipment" };
const GOV_ELEC = { label: "GOV.UK: Electronic devices and electrical items in luggage", url: "https://www.gov.uk/hand-luggage-restrictions/electronic-devices-and-electrical-items" };
const TFL_ULEZ = { label: "Transport for London: ULEZ", url: "https://tfl.gov.uk/modes/driving/ultra-low-emission-zone" };

const SECURITY =
  "Every bag is labelled with your booking reference and sealed at collection, so you can see on return that it has not been opened. Bags are logged when they arrive and kept in a monitored facility with controlled access. We only hand bags back to you, or to someone you name when you book, after checking the booking reference.\n\nGoods in transit cover applies while your bags are on the road with us. If anything in your bag is high value, tell us when you book and ask about extra cover for stored items. We do not store cash, jewellery, passports you need to travel with, food, liquids that could leak, or anything flammable or illegal.";

const WHY =
  "- **We come to you.** No carrying cases across London to a shop or locker, and no opening hours to work around.\n- **One price before you book**, covering collection, storage and return, with nothing added on the day.\n- **Sealed, labelled and logged** bags, returned only against your booking reference.\n- **A London removals team**, not an app, so the same people who move homes handle your bags.\n- **Real people to talk to** by phone and WhatsApp before, during and after your booking.";

export const luggagePages: ServiceCopy[] = [
  /* ---------- 1. Luggage storage (hub for bag types) ---------- */
  {
    slug: "/luggage-storage-london",
    name: "Luggage storage",
    icon: "bag",
    img: "team",
    group: "Luggage storage and delivery",
    quoteCat: "storage",
    card: "Suitcases, cabin bags and backpacks collected from your door, stored safely and brought back.",
    lead:
      "Boxhubb London stores luggage of every size, from a single cabin bag to a family's worth of suitcases. Instead of dragging your cases to a locker or a shop counter, our team collects them from your hotel, home or office, keeps them sealed and secure, and delivers them back wherever and whenever you need them.",
    sections: {
      "Luggage storage that comes to you":
        "Most London luggage storage means finding a café or station locker, queuing to drop your bag and making sure you are back before it closes. We work the other way round. You tell us where your bags are and where they need to be, and a uniformed member of our team does the carrying.\n\nIt suits travellers with a late flight, people between rentals, students at the end of term, and anyone who wants a free day in London without a suitcase in tow.",
      "Bags and suitcases we store":
        "### Suitcase storage\nStandard checked suitcases, hard or soft shell, stored upright and sealed. This is the most common booking we take.\n\n### Large and oversized luggage\nExtra large cases, trunks and overweight bags. Tell us if a bag is over 32 kg so we send two people to lift it safely.\n\n### Cabin bags and hand luggage\nWheeled cabin cases, laptop bags and small holdalls. A good option if you only need a few hours free before a flight or a train.\n\n### Backpack storage\nTravel rucksacks and day packs. Straps are tucked and packs are bagged so nothing catches or tears.\n\n### Duffel and holdall storage\nSoft bags without a frame are stored on shelves, not stacked under heavy cases, so the contents are not crushed.\n\n### Sports bag storage\nKit bags, racket bags and boot bags. For golf clubs, skis, bikes or instruments see [special item storage](/special-item-storage-london).\n\n### Shopping bag storage\nBought more than you can carry? We collect shopping bags and boxes and deliver them to your hotel or home, or keep them until you fly.\n\n### Multiple bags and group storage\nFamilies, tour groups and wedding parties can book every bag under one reference, collected in one visit and returned together.",
      "How luggage storage works":
        "1. Get a quote online or on WhatsApp with your collection address, the number and size of bags, and the return date.\n2. We confirm a fixed price and a collection window.\n3. A Boxhubb team member collects, labels and seals each bag in front of you.\n4. Your bags are logged and stored securely until you need them.\n5. We deliver them back to your chosen address, or you ask for an earlier return.",
      "How long you can store your bags":
        "Store for a few hours, overnight, a few weeks or several months. For same day or short stays see [left luggage in London](/left-luggage-london). For a month or longer, including students and people relocating, see [long term luggage storage](/long-term-luggage-storage-london).",
      "Security, sealing and insurance": SECURITY,
      "Luggage storage prices":
        "Luggage storage is priced on the number and size of bags, how long you store them and where we collect from and deliver to. A single cabin bag for a day costs far less than five large cases for a month. You get one fixed price before you book, with collection, storage and return included.",
      "Our other luggage services":
        "- [Luggage collection and delivery](/luggage-collection-and-delivery-london): door to door, with no storage needed.\n- [Airport luggage storage](/airport-luggage-storage-london): bags collected before or after a flight.\n- [Hotel and Airbnb luggage storage](/hotel-and-airbnb-luggage-storage-london): before check in and after check out.\n- [Parcel and business storage](/parcel-storage-london): for companies that need somewhere to hold parcels and kit.",
    },
    sources: [GOV_HAND],
    related: ["/luggage-collection-and-delivery-london", "/airport-luggage-storage-london", "/left-luggage-london", "/long-term-luggage-storage-london", "/storage-by-the-box"],
  },

  /* ---------- 2. Luggage collection and delivery ---------- */
  {
    slug: "/luggage-collection-and-delivery-london",
    name: "Luggage collection and delivery",
    icon: "truck",
    img: "van",
    group: "Luggage storage and delivery",
    quoteCat: "delivery",
    card: "Bags collected from one London address and delivered to another, same day where possible.",
    lead:
      "Boxhubb London collects luggage from one address and delivers it to another, so you can travel light. Send cases from your home to a hotel, from a hotel to the airport, or from storage straight to your new flat. Every bag is sealed at collection and handed over only to you or the person you name.",
    sections: {
      "Luggage delivery services we offer":
        "### Luggage collection\nWe collect from homes, hotels, offices, student halls and stations across London, at a time window that suits you.\n\n### Luggage delivery\nWe deliver to any London address, and further afield on request. You get a delivery window and a message when the driver is on the way.\n\n### Door to door luggage delivery\nCollection and delivery in one booking, with no storage in between. Popular for moving between short lets or sending bags ahead to a wedding or event venue.\n\n### Same day luggage delivery\nBook early in the day and we will try to collect and deliver within London the same day. Availability depends on distance and time of booking, so we confirm before you pay.\n\n### Airport collection and storage to airport delivery\nWe can collect bags after you land, or bring stored bags to the airport before you fly. See [airport luggage storage](/airport-luggage-storage-london) for details by airport.\n\n### Luggage packing and repacking\nNeed a bag repacked to meet an airline weight limit, or a few things moved into boxes? Our [packing team](/packing-services-london) can help, and we sell [boxes and materials](/packing-materials-london).",
      "How luggage collection works":
        "1. Tell us the collection address, delivery address, number of bags and preferred times.\n2. We confirm a fixed price and two time windows.\n3. Our team collects, seals and labels each bag.\n4. We deliver to the named person at the delivery address and confirm when it is done.",
      "Who uses luggage delivery":
        "- Travellers with a gap between hotel check out and an evening flight.\n- People moving between flats who only have bags and a few boxes. For more than that, see [small removals](/small-removals-london).\n- Students moving into halls or a new house share. See [student removals](/student-removals-london).\n- Businesses sending delegate luggage or event kit across London.",
      "Luggage delivery prices":
        "The price depends on the number and size of bags, the distance between addresses, how quickly you need it and whether storage is needed in between. Same day and timed deliveries cost more than a flexible window. You get one fixed price before you book.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [TFL_ULEZ],
    related: ["/luggage-storage-london", "/airport-luggage-storage-london", "/hotel-and-airbnb-luggage-storage-london", "/same-day-removals-london", "/man-and-van-london"],
  },

  /* ---------- 3. Airport luggage storage hub ---------- */
  {
    slug: "/airport-luggage-storage-london",
    name: "Airport luggage storage",
    icon: "plane",
    img: "team",
    group: "Luggage storage and delivery",
    quoteCat: "airport",
    card: "Bags stored before or after your flight and delivered to or from Heathrow, Gatwick, Stansted, Luton and London City.",
    lead:
      "Arriving early, leaving late or stopping in London between flights? Boxhubb London collects your luggage, stores it safely and brings it to or from all five London airports: Heathrow, Gatwick, Stansted, Luton and London City. You spend the day in London, not guarding a suitcase.",
    sections: {
      "London airports we cover":
        "- [Heathrow luggage storage](/heathrow-luggage-storage)\n- [Gatwick luggage storage](/gatwick-luggage-storage)\n- [Stansted luggage storage](/stansted-luggage-storage)\n- [Luton Airport luggage storage](/luton-airport-luggage-storage)\n- [London City Airport luggage storage](/london-city-airport-luggage-storage)",
      "How airport luggage storage works":
        "1. Book with your flight details, the number of bags and where you want them collected or delivered.\n2. **Arriving:** we meet you at an agreed point at the airport, or collect from your first night's hotel, then store your bags until you need them.\n3. **Departing:** we collect from your hotel, home or our store and bring your bags to the airport at an agreed time before your flight.\n4. Each bag is sealed and labelled, and handed back only against your booking reference.\n\nWe agree the exact meeting point and time when you book, because the best spot differs by airport and terminal.",
      "Storage before and after your flight":
        "- **Long layover:** leave your bags with us and see London for the day.\n- **Late flight:** check out of your hotel in the morning, and we bring your bags to the airport in the evening.\n- **Early arrival:** land before your hotel check in time, and we deliver your bags once your room is ready.\n- **Trips away:** store your London luggage while you travel elsewhere, and get it back when you return.",
      "Packing for the airport":
        "Your bags still go through airport security when you check in, so pack them as you would for the flight. Liquids, batteries and sharp items in particular have their own rules. Check the latest [hand luggage restrictions](https://www.gov.uk/hand-luggage-restrictions) and [hold baggage rules](https://www.gov.uk/hand-luggage-restrictions/hold-baggage) on GOV.UK before you hand your bags to us.",
      "Airport luggage storage prices":
        "The price depends on the airport, the number and size of bags, how long we store them and how precise the timing needs to be. Heathrow and London City are usually quicker to reach from central London than Stansted or Luton, which is reflected in the price. You get one fixed price before you book.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [GOV_HAND, GOV_HOLD],
    related: ["/heathrow-luggage-storage", "/gatwick-luggage-storage", "/stansted-luggage-storage", "/luton-airport-luggage-storage", "/london-city-airport-luggage-storage", "/luggage-collection-and-delivery-london"],
  },

  /* ---------- 4 to 8. One page per airport ---------- */
  {
    slug: "/heathrow-luggage-storage",
    name: "Heathrow luggage storage",
    icon: "plane",
    img: "team",
    group: "Luggage storage and delivery",
    quoteCat: "airport",
    area: ["Heathrow Airport", "London"],
    card: "Luggage collected from or delivered to Heathrow Terminals 2, 3, 4 and 5.",
    lead:
      "Boxhubb London stores your luggage before or after a Heathrow flight and moves it between the airport and anywhere in London. Spend a long layover in the city, check out of your hotel early, or arrive before your room is ready, and let us handle the bags.",
    sections: {
      "Heathrow terminals we serve":
        "Heathrow has four passenger terminals in use: Terminals 2, 3, 4 and 5. Check which terminal your airline uses on the [Heathrow website](https://www.heathrow.com) before you book, and we will agree a meeting point at that terminal.",
      "Getting between Heathrow and central London":
        "Heathrow is in the London Borough of Hillingdon, about 15 miles west of central London. The Elizabeth line, the Piccadilly line and the Heathrow Express to Paddington all serve the airport. Travelling on any of them is far easier without luggage, which is why many visitors send their bags with us and travel light.",
      "Heathrow luggage storage options":
        "- **Layover storage:** we take your bags at Heathrow and return them before your onward flight.\n- **Storage to Heathrow:** we collect from your London hotel or home and deliver to the terminal before you fly.\n- **Heathrow to your hotel:** we collect after you land and deliver to your hotel, or store the bags until you check in.\n- **While you are away:** store the luggage you do not need for a trip, then get it back on your return.",
      "Heathrow luggage storage prices":
        "Prices depend on the number and size of bags, how long we store them and the London address at the other end. West London addresses close to Heathrow, such as [Ealing](/areas/ealing) or [Hammersmith](/areas/hammersmith), are usually cheapest to serve. You get a fixed price before you book.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [{ label: "Heathrow Airport", url: "https://www.heathrow.com" }, GOV_HAND],
    related: ["/airport-luggage-storage-london", "/gatwick-luggage-storage", "/luggage-collection-and-delivery-london", "/areas/west-london"],
  },
  {
    slug: "/gatwick-luggage-storage",
    name: "Gatwick luggage storage",
    icon: "plane",
    img: "team",
    group: "Luggage storage and delivery",
    quoteCat: "airport",
    area: ["Gatwick Airport", "London"],
    card: "Luggage taken to or from Gatwick North and South Terminals and stored in London.",
    lead:
      "Boxhubb London collects, stores and delivers luggage for Gatwick flights. We bring your bags from your London hotel or home to Gatwick before you fly, or collect them after you land, so the train journey into the city is light and easy.",
    sections: {
      "Gatwick terminals we serve":
        "Gatwick has two terminals, North and South, linked by a free shuttle. Your airline and booking tell you which one you need. We agree the meeting point at your terminal when you book. Check the latest information on the [Gatwick Airport website](https://www.gatwickairport.com).",
      "Getting between Gatwick and London":
        "Gatwick is in West Sussex, near Crawley, about 30 miles south of central London. The Gatwick Express runs to London Victoria, and Thameslink and Southern trains serve London Bridge, Blackfriars and other stations. South London addresses such as [Clapham](/areas/clapham) and [Croydon](/areas/croydon) are on the way, which can keep the price down.",
      "Gatwick luggage storage options":
        "- **Storage to Gatwick:** we collect from your London address and deliver to the terminal before your flight.\n- **Gatwick to London:** we collect after you land and deliver to your hotel or home, or store the bags until you are ready.\n- **Between trips:** store the luggage you do not need while you travel, and get it back when you return.",
      "Gatwick luggage storage prices":
        "Prices depend on the number and size of bags, how long we store them, the London address at the other end and how fixed the timing is. Gatwick is further from central London than Heathrow, so allow a little more time when you book. You get one fixed price before you pay.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [{ label: "Gatwick Airport", url: "https://www.gatwickairport.com" }, GOV_HAND],
    related: ["/airport-luggage-storage-london", "/heathrow-luggage-storage", "/luggage-collection-and-delivery-london", "/areas/south-london"],
  },
  {
    slug: "/stansted-luggage-storage",
    name: "Stansted luggage storage",
    icon: "plane",
    img: "team",
    group: "Luggage storage and delivery",
    quoteCat: "airport",
    area: ["Stansted Airport", "London"],
    card: "Bags delivered to or collected from Stansted, and stored in London between trips.",
    lead:
      "Boxhubb London moves and stores luggage for Stansted flights. Many Stansted flights leave early in the morning or land late at night, so sending your bags with us means you are not hauling cases across London at the quietest times of day.",
    sections: {
      "Stansted terminal and meeting points":
        "Stansted has a single terminal building, which keeps handovers simple. We agree a meeting point with you when you book. Check flight and terminal information on the [Stansted Airport website](https://www.stanstedairport.com).",
      "Getting between Stansted and London":
        "Stansted is in Essex, about 35 miles north east of central London. The Stansted Express runs to Tottenham Hale and Liverpool Street. North and east London addresses such as [Stratford](/areas/stratford), [Hackney](/areas/hackney) and [Islington](/areas/islington) are the most direct for us to serve.",
      "Stansted luggage storage options":
        "- **Storage to Stansted:** we collect from your London address the day before or on the day, and deliver to the airport.\n- **Stansted to London:** we collect after you land and deliver to your hotel or home.\n- **Store while you travel:** keep the bags you do not need in London until you are back.",
      "Stansted luggage storage prices":
        "Stansted is one of the furthest London airports from the centre, so travel time is a bigger part of the price. Prices also depend on bag numbers and sizes, storage time and timing. Booking a day ahead for early morning flights is usually cheaper than a same day request. You get one fixed price before you book.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [{ label: "London Stansted Airport", url: "https://www.stanstedairport.com" }, GOV_HAND],
    related: ["/airport-luggage-storage-london", "/luton-airport-luggage-storage", "/luggage-collection-and-delivery-london", "/areas/east-london"],
  },
  {
    slug: "/luton-airport-luggage-storage",
    name: "Luton Airport luggage storage",
    icon: "plane",
    img: "team",
    group: "Luggage storage and delivery",
    quoteCat: "airport",
    area: ["London Luton Airport", "London"],
    card: "Luggage collected from or delivered to Luton Airport, with storage in London.",
    lead:
      "Boxhubb London collects, stores and delivers luggage for flights from London Luton Airport. Send your cases ahead from your London address, or have them collected when you land, and travel between Luton and the city without the weight.",
    sections: {
      "Luton terminal and meeting points":
        "Luton has one passenger terminal. We agree a meeting point and time with you when you book. Check flight information on the [London Luton Airport website](https://www.london-luton.co.uk).",
      "Getting between Luton and London":
        "Luton Airport is in Bedfordshire, about 35 miles north of central London. Trains run from Luton Airport Parkway to St Pancras and other London stations, with a shuttle link to the terminal. North London addresses such as [Camden](/areas/camden) and [Hampstead](/areas/hampstead) are the most direct for us to serve.",
      "Luton luggage storage options":
        "- **Storage to Luton:** we collect from your London address and deliver to the terminal before you fly.\n- **Luton to London:** we collect after you land and deliver to your hotel or home, or store the bags.\n- **Between trips:** store what you do not need in London until you return.",
      "Luton luggage storage prices":
        "Travel time from London is a large part of the price for Luton, along with the number and size of bags, storage time and how precise the timing needs to be. Booking ahead for early flights helps keep the cost down. You get one fixed price before you book.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [{ label: "London Luton Airport", url: "https://www.london-luton.co.uk" }, GOV_HAND],
    related: ["/airport-luggage-storage-london", "/stansted-luggage-storage", "/luggage-collection-and-delivery-london", "/areas/north-london"],
  },
  {
    slug: "/london-city-airport-luggage-storage",
    name: "London City Airport luggage storage",
    icon: "plane",
    img: "team",
    group: "Luggage storage and delivery",
    quoteCat: "airport",
    area: ["London City Airport", "London"],
    card: "Bags moved between London City Airport, the City, Canary Wharf and your hotel.",
    lead:
      "Boxhubb London stores and delivers luggage for flights from London City Airport. It is a favourite with business travellers, so we often move bags between the airport, offices in the City and Canary Wharf, and hotels, leaving you free for meetings.",
    sections: {
      "London City terminal and meeting points":
        "London City Airport has one compact terminal in the Royal Docks, so handovers are quick. We agree a meeting point and time when you book. Check flight information on the [London City Airport website](https://www.londoncityairport.com).",
      "Getting between London City Airport and the city":
        "The airport is in Newham, east London, about 7 miles from the City of London, and the DLR stops at the terminal. Bags are easy to move to [Canary Wharf](/areas/canary-wharf), [Stratford](/areas/stratford), [Shoreditch](/areas/shoreditch) and the City of London, often within a couple of hours.",
      "London City luggage storage options":
        "- **Business trips:** we collect your bags after you land and deliver them to your hotel, so you can go straight to a meeting.\n- **Storage to the airport:** we collect from your hotel or office and deliver before your flight.\n- **Day stopovers:** leave your bags with us between flights and get them back at the terminal.",
      "London City luggage storage prices":
        "London City is close to central and east London, so it is usually one of the quickest and cheapest airports for us to serve. Prices depend on the number and size of bags, storage time and how precise the timing needs to be. You get one fixed price before you book.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [{ label: "London City Airport", url: "https://www.londoncityairport.com" }, GOV_HAND],
    related: ["/airport-luggage-storage-london", "/heathrow-luggage-storage", "/parcel-storage-london", "/areas/east-london"],
  },

  /* ---------- 9. Left luggage (hours and days) ---------- */
  {
    slug: "/left-luggage-london",
    name: "Left luggage",
    icon: "clock",
    img: "team",
    group: "Luggage storage and delivery",
    quoteCat: "short",
    card: "Bags stored for a few hours, overnight or a few days, then brought to wherever your day ends.",
    lead:
      "Boxhubb London offers left luggage with a difference: we collect your bags and deliver them back to wherever your day ends. Use it for the gap between hotel check out and an evening train, an overnight stop, or a day of sightseeing without a suitcase.",
    sections: {
      "Left luggage options":
        "### Hourly luggage storage\nFor a few free hours between check out and a train or flight. We collect from your hotel or home and deliver to your next stop at the time you choose.\n\n### Overnight luggage storage\nStaying one night somewhere small, or flying out early? Leave your big cases with us overnight and travel with a day bag.\n\n### Sightseeing luggage storage\nOn a day trip to London with your bags? We collect from your arrival point and deliver to your evening accommodation, station or airport.",
      "How short term luggage storage works":
        "1. Tell us where to collect, where to deliver and the times.\n2. We confirm a fixed price.\n3. Our team collects, seals and labels your bags.\n4. Your bags wait in secure storage, then arrive at your next stop at the agreed time.",
      "Why not use a station locker":
        "Station left luggage desks and shop drop points can be handy, but you still have to carry your bags there, get back before they close and carry everything again afterwards. With Boxhubb you hand your bags over at your door and get them back at the next one. For a single small bag on a short stop, a drop point may cost less. For several cases or an awkward journey, collection usually wins.",
      "Left luggage prices":
        "Left luggage is priced on the number and size of bags, the collection and delivery addresses and how long we hold them. A few hours in central London costs less than a full day with delivery to an airport. You get one fixed price before you book.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [{ label: "Visit London: Travel information", url: "https://www.visitlondon.com/traveller-information" }],
    related: ["/luggage-storage-london", "/hotel-and-airbnb-luggage-storage-london", "/airport-luggage-storage-london", "/luggage-collection-and-delivery-london"],
  },

  /* ---------- 10. Long term luggage storage ---------- */
  {
    slug: "/long-term-luggage-storage-london",
    name: "Long term luggage storage",
    icon: "cal",
    img: "storage",
    group: "Luggage storage and delivery",
    quoteCat: "long",
    card: "Suitcases and boxes stored by the month for students, expats and people between homes.",
    lead:
      "Boxhubb London stores suitcases and boxes for a month or more, with collection from your London address and delivery back when you are ready. It is built for students between terms, expats between postings and anyone who needs their bags kept safely while they are away.",
    sections: {
      "Long term luggage storage options":
        "### Monthly luggage storage\nStore suitcases and boxes month by month, with no long contract. Ask for everything back, or one bag at a time.\n\n### Student luggage storage\nEnd of term in halls or a house share? We collect your cases and boxes, store them over the summer and deliver them to your new address in September. See [student storage](/student-storage-london) and [student removals](/student-removals-london).\n\n### Expat and relocation luggage storage\nMoving abroad for a few months, or arriving in London before your flat is ready? Keep your luggage with us until you have an address. For a whole home, see [storage while abroad](/storage-while-abroad-london).",
      "How long term storage works":
        "1. Tell us how many bags and boxes you have and roughly how long you need storage.\n2. We collect, seal and label each item, and send you a list.\n3. Your items are stored securely for as long as you need.\n4. Ask for all or part of it back and we deliver to any London address, or further afield on request.",
      "What you can store long term":
        "Clothes, shoes, books, bedding, small electricals, documents and personal items packed in suitcases or sealed boxes. Do not store food, liquids that could leak, aerosols, batteries that are damaged or swollen, cash, jewellery or anything flammable or illegal. Need sturdy boxes? Order [boxes and materials](/packing-materials-london).",
      "Long term luggage storage prices":
        "Long term storage is priced per bag or box per month, plus collection and return delivery. Storing for longer can bring the monthly cost down, so ask us when you book. You get a fixed price before you commit.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [GOV_ELEC],
    related: ["/student-storage-london", "/storage-by-the-box", "/storage-while-abroad-london", "/luggage-storage-london"],
  },

  /* ---------- 11. Special item storage ---------- */
  {
    slug: "/special-item-storage-london",
    name: "Special item storage",
    icon: "camera",
    img: "storage",
    group: "Luggage storage and delivery",
    quoteCat: "special",
    card: "Guitars, instruments, camera kit, golf clubs, skis, bikes, prams and mobility aids stored with care.",
    lead:
      "Some things do not fit a locker and should not be squashed under a suitcase. Boxhubb London collects, stores and delivers musical instruments, camera equipment, sports gear, bikes, baby equipment and mobility aids, with padding and handling suited to each item.",
    sections: {
      "Items we store":
        "### Guitar storage\nAcoustic, electric and bass guitars stored in their cases, upright and away from heat sources. If you do not have a hard case, tell us and we will wrap it in padding.\n\n### Musical instrument storage\nViolins, cellos, keyboards, brass and woodwind in their cases. Pianos are moved and stored as a removal job, so ask our team.\n\n### Camera equipment storage\nCamera bodies, lenses, lighting and tripods in padded cases. Lithium batteries should be removed and kept with you where possible.\n\n### Sports equipment storage\nKit bags, rackets, cricket and hockey bags, and boxing kit, kept dry and off the floor.\n\n### Golf club storage\nGolf bags and travel cases, stored upright with heads protected.\n\n### Ski and snowboard storage\nSkis, snowboards and boot bags between trips, or while you wait for a flight.\n\n### Bicycle and folding bike storage\nRoad, hybrid and folding bikes, wrapped to protect the frame and drivetrain. Bike boxes and bags are welcome.\n\n### Camping equipment storage\nTents, rucksacks and camping kit. Please make sure tents are dry before storage.\n\n### Baby equipment storage\nPrams, pushchairs, car seats and travel cots, useful for visiting family or between trips.\n\n### Wheelchair and mobility equipment storage\nFolding wheelchairs, walkers and mobility scooters, handled carefully and returned when and where you need them.",
      "How we handle special items":
        "Each item is checked with you at collection, photographed if you wish, wrapped or padded where needed and labelled with your booking reference. Fragile and long items are stored where they will not be stacked on. Tell us about any existing damage, missing parts or special instructions when you book.",
      "Flying with sports equipment and instruments":
        "If you are taking your gear on a flight, airline rules on size, weight and packing apply as well as security rules. Read the GOV.UK guidance on [sports equipment in luggage](https://www.gov.uk/hand-luggage-restrictions/sports-equipment) and check with your airline. We can deliver your equipment to the airport so you only have to deal with check in.",
      "Special item storage prices":
        "Prices depend on the item, its size and weight, how long we store it and the collection and delivery addresses. Bikes and mobility scooters cost more than a guitar in a case, for example. You get one fixed price before you book.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [GOV_SPORTS],
    related: ["/luggage-storage-london", "/airport-luggage-storage-london", "/heavy-item-removals-london", "/single-item-removals-london"],
  },

  /* ---------- 12. Parcel and business storage ---------- */
  {
    slug: "/parcel-storage-london",
    name: "Parcel and business storage",
    icon: "box",
    img: "office",
    group: "Luggage storage and delivery",
    quoteCat: "business",
    card: "Parcels received, stock and event kit held, and courier collections handled for London businesses.",
    lead:
      "Boxhubb London gives businesses somewhere to hold parcels, boxes, stock and event kit, with collection and delivery across London. Use us as a drop off point for couriers, a place to keep exhibition stands between shows, or a way to look after delegate luggage on event days.",
    sections: {
      "Business storage services":
        "### Parcel storage\nParcels collected or received on your behalf and held until you need them, so nothing is left on a doorstep or with a neighbour.\n\n### Box storage\nArchive boxes, marketing materials and samples stored by the box. For larger volumes, see [business storage](/business-storage-london).\n\n### Courier collection and drop off\nWe hand your outgoing parcels to couriers, or collect incoming ones, at times that suit your team.\n\n### Business and delegate luggage\nConference and event organisers can book luggage collection from a reception desk, secure storage during the day and delivery to hotels or airports afterwards.\n\n### Corporate storage accounts\nRegular needs? We can set up an account with one point of contact, agreed collection days and a monthly invoice.\n\n### Event equipment storage\nBanners, stands, AV kit and merchandise stored between events and delivered to the venue on the day.\n\n### Exhibition and trade show storage\nStands and stock held between show days, delivered to London venues such as ExCeL in the Royal Docks, and collected at break down.",
      "How business storage works":
        "1. Tell us what you need to store or move, how often, and the addresses involved.\n2. We agree collection days or times, and a fixed price or account rate.\n3. Each item is labelled, logged and stored securely.\n4. Ask for items back, or for delivery to a venue, client or courier, and we deliver.",
      "Who it suits":
        "- Online sellers and small brands without a warehouse.\n- Office based teams who need parcels handled when nobody is in.\n- Event and exhibition organisers.\n- Companies relocating, refurbishing or downsizing. See [office removals](/office-removals-london) and [commercial removals](/commercial-removals-london).",
      "Business storage prices":
        "Prices depend on the volume you store, how often you need collections and deliveries, and how quickly you need items back. Regular customers can move to an account with monthly invoicing. Ask for a quote with a rough idea of volumes and we will suggest the most cost effective setup.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [TFL_ULEZ],
    related: ["/business-storage-london", "/storage-london", "/office-removals-london", "/sectors"],
  },

  /* ---------- 13. Hotel and Airbnb luggage storage ---------- */
  {
    slug: "/hotel-and-airbnb-luggage-storage-london",
    name: "Hotel and Airbnb luggage storage",
    icon: "key",
    img: "handshake",
    group: "Luggage storage and delivery",
    quoteCat: "hotel",
    card: "Guest bags stored before check in and after check out, and collected straight from the hotel.",
    lead:
      "Boxhubb London stores luggage for hotel and Airbnb guests before check in and after check out. Guests can explore London without their bags, and hosts and small hotels do not need to give up a room or a hallway to suitcases.",
    sections: {
      "For guests":
        "### Hotel guest luggage storage\nCheck out in the morning, hand your bags to our team at reception and get them back at your station, airport or next hotel later in the day.\n\n### Airbnb guest luggage storage\nMost short lets have strict check in and check out times and nowhere to leave bags. We collect from the property and deliver to your next stop, or hold your bags until you can get in.",
      "For hotels and hosts":
        "### Hotel to storage collection\nSmall hotels, guesthouses and serviced apartments can offer guests luggage storage without a luggage room. We collect from your reception at agreed times and deliver bags wherever guests need them.\n\n### Airbnb and short let hosts\nGive guests an easy answer when they ask where to leave their bags, and keep your property clear for cleaners between stays. Ask us about a simple referral arrangement.",
      "How it works":
        "1. The guest, or the host on their behalf, books with the collection address, number of bags and where they need to go.\n2. We confirm a fixed price and collection time.\n3. Our team collects from reception or the property, sealing and labelling each bag.\n4. Bags are stored securely and delivered to the guest's next stop at the agreed time.",
      "Hotel and Airbnb luggage storage prices":
        "Prices depend on the number and size of bags, how long we store them and where they need to go next. Hotels and hosts with regular bookings can ask about account rates. Guests always see one fixed price before booking.",
      "Security, sealing and insurance": SECURITY,
    },
    sources: [{ label: "Visit London: Travel information", url: "https://www.visitlondon.com/traveller-information" }],
    related: ["/left-luggage-london", "/luggage-collection-and-delivery-london", "/airport-luggage-storage-london", "/sectors"],
  },
];

for (const p of luggagePages) if (!p.sections["Why choose Boxhubb for luggage"]) p.sections["Why choose Boxhubb for luggage"] = WHY;

export const luggageBySlug = new Map(luggagePages.map((p) => [p.slug, p]));
