/**
 * Service page copy. Section keys match the H2 outline in the page plan sheet.
 * Shared sections (areas we cover, why choose us, FAQs, get a quote, prices) are rendered by the template.
 *
 * Text format: paragraphs separated by a blank line, bullet lines start with "- ", numbered steps with "1. ".
 */

export type ServiceCopy = {
  slug: string;
  name: string; // short name for menus and cards
  icon: string;
  img: "house" | "office" | "longDistance" | "packing" | "manVan" | "flat" | "storage" | "fineArt" | "team" | "hero";
  group: "Home moves" | "Business moves" | "Man and van and furniture" | "Packing and specialist" | "Storage" | "Clearance and add ons";
  card: string; // one line for cards
  lead: string; // first paragraph under the H1, answers the search fast
  sections: Record<string, string>;
  pricing?: string; // what drives the price for this service
  needsConfirm?: string; // why this page needs Boxhubb's confirmation before indexing
};

export const services: ServiceCopy[] = [
  {
    slug: "/house-removals-london",
    name: "House removals",
    icon: "home",
    img: "house",
    group: "Home moves",
    card: "Whole home moves from one bedroom to five, packed, moved and placed room by room.",
    lead:
      "Boxhubb London moves homes of every size across all 32 London boroughs. One trained crew wraps your furniture, loads it safely, drives it to your new home and places everything in the right room. You get one fixed price agreed before we lift a box.",
    sections: {
      "Moves by home size":
        "Every home is different, so we size the crew and van to your inventory, not a guess. As a rough guide:\n\n- Studio or one bed flat: two movers and a medium or Luton van, usually half a day.\n- Two bed flat or house: two or three movers and a Luton van, usually most of a day.\n- Three bed house: three or four movers and one large van or two Luton vans, usually a full day.\n- Four and five bed homes: four to six movers and a lorry, often a full day or a pack day plus a move day.\n\nWe confirm the exact crew and vehicle after a free video survey or a short call.",
      "What is included":
        "Every house removal includes:\n\n- A uniformed, trained crew and a clean, equipped van.\n- Furniture blankets, stretch wrap and straps.\n- Floor, banister and door frame protection where needed.\n- Mattress covers and sofa covers.\n- Basic dismantling and reassembly of beds and tables.\n- Goods in transit and public liability insurance.\n- Fuel, Congestion Charge and ULEZ built into your fixed price.",
      "Packing options":
        "You can pack yourself, ask us to pack only the fragile items, or let our team pack the whole home the day before. We use double walled boxes, packing paper, bubble wrap and wardrobe boxes, and we label every box by room so unpacking is easy. See our [packing service](/packing-services-london) or order [boxes and materials](/packing-materials-london).",
      "Furniture dismantling and reassembly":
        "Beds, wardrobes, dining tables and desks often need to come apart to get through London doors and stairwells. Our crew dismantles them, bags and labels every fixing, and rebuilds them at your new home. More details on our [dismantling and assembly](/furniture-dismantling-and-assembly-london) page.",
      "Storage during your move":
        "Completion dates do not always line up. If there is a gap between moving out and moving in, we can collect your belongings, keep them in secure storage and deliver them when you are ready. See [storage during your move](/storage-during-your-move).",
    },
    pricing:
      "The price of a house move depends on how much you are moving, the access at both homes (stairs, lifts, parking), the distance, the day of the week and any extras such as packing or storage.",
  },
  {
    slug: "/flat-removals-london",
    name: "Flat removals",
    icon: "flat",
    img: "flat",
    group: "Home moves",
    card: "Walk ups, tight stairwells and lift bookings planned in advance.",
    lead:
      "Most Londoners live in flats, and most flat moves involve stairs, lifts, concierge rules or nowhere to park. Boxhubb London plans each flat removal around those problems before the day, so your move runs on time and nothing gets marked on the way out.",
    sections: {
      "Studio and one bed moves":
        "Studios and one bed flats are often moved in a morning with two movers and the right sized van. If you only have a few large items and some boxes, our [small removals](/small-removals-london) or [man and van](/man-and-van-london) service may be cheaper.",
      "Moves with no lift":
        "Fourth floor, no lift, narrow stairs. We have done it many times. We measure large items against the stairwell during the survey, bring enough crew to carry safely, and dismantle furniture where it will not fit in one piece. Stair carries are built into the time and price from the start, so there are no surprises on the day.",
      "Concierge and building rules":
        "Many London blocks ask for a service lift booking, a certificate of insurance, set moving hours or a refundable deposit. Send us the building manager's details and we will contact them, book the lift and send the paperwork. We also protect lift walls and communal corridors before moving anything.",
      "Parking and loading":
        "Parking is the biggest headache in most London flat moves. We check the street for controlled parking, red routes and loading bays when we quote. Where the van cannot stop legally close to your door, we can apply to the council for a parking bay suspension. Read our [parking suspension guide](/parking-suspension-for-removals-london).",
      "Flat share and couple moves":
        "Moving out of a flat share? We can move just your room and your share of the kitchen. Moving in together from two flats? We can collect from both addresses on the same day and deliver everything to your new home.",
    },
    pricing: "Flat move prices depend on the floor, lift access, the walk from the van, the amount you are moving and the distance between flats.",
  },
  {
    slug: "/man-and-van-london",
    name: "Man and van",
    icon: "van",
    img: "manVan",
    group: "Man and van and furniture",
    card: "A driver, a clean van and a helping hand for small moves and single items.",
    lead:
      "Our London man and van service is a fast, flexible way to move a small flat, a room, or a few large items. You get a trained driver, a clean van with blankets and straps, and a helping hand to load and unload. Book one mover or two, by the hour or for a fixed price.",
    sections: {
      "Hourly rates":
        "Man and van work in London is usually priced by the hour, with a minimum booking. The rate depends on the size of the van, how many movers you need and the day of the week. We will always tell you the hourly rate, the minimum time and any travel time before you book, so you know what you are paying for.",
      "One man or two men and a van":
        "One man and a van suits light loads where you can help carry, such as boxes, bags and small furniture. Two men and a van is safer and faster for anything heavy, such as sofas, wardrobes, washing machines or stair carries. If you are not sure, tell us what you are moving and we will recommend the right option.",
      "Van sizes explained":
        "- Small van: a few boxes and small items, for example one person moving out of a room share.\n- Medium van: a studio flat or a handful of furniture pieces.\n- Luton van with tail lift: a one or two bed flat, or large items like a sofa, fridge freezer and bed.\n\nA Luton van is the most common choice for London flat moves.",
      "What we can move":
        "Studio and one bed flats, student rooms, single furniture items, marketplace purchases, office equipment, boxes going to or from storage, and items for charity or recycling. If you are moving a whole house, our [house removals](/house-removals-london) service is usually better value.",
      "Same day and short notice bookings":
        "We keep some vans free for short notice jobs. If you need help today or tomorrow, call us first thing and we will tell you straight away what we can do. See [same day removals](/same-day-removals-london).",
    },
    pricing: "Man and van prices depend on the van size, the number of movers, how long the job takes, stairs at either end and parking.",
  },
  {
    slug: "/office-removals-london",
    name: "Office removals",
    icon: "office",
    img: "office",
    group: "Business moves",
    card: "Desks, IT and files moved and set up, planned around your working week.",
    lead:
      "Boxhubb London moves offices of every size, from a five desk studio to a multi floor headquarters. We plan your office removal around your working week, label every crate to its new desk and can move over a weekend so your team starts on Monday as normal.",
    sections: {
      "Our office move process":
        "1. Site visit or video survey of both offices.\n2. A written move plan with timings, crate numbers and a floor plan.\n3. Crate delivery and labelling for every desk and team.\n4. The move itself, often in the evening or at the weekend.\n5. Desks rebuilt, crates unpacked to the right desk and packaging removed.\n6. A follow up call to sort any snags.",
      "Out of hours and weekend moves":
        "Most office moves happen after work on a Friday or over the weekend, so the business does not lose working days. We can also split larger moves into phases, one floor or team at a time. See our [weekend and evening removals](/weekend-and-evening-removals-london).",
      "IT and server relocation":
        "Computers, screens and printers are packed in anti static materials, with cables labelled so they go back in the right place. For servers and comms rooms we work with your IT team or provider. Read more about [IT relocation](/it-relocation-london).",
      "Crate hire":
        "Plastic crates are stronger, faster and cleaner than cardboard. We deliver them a few days before the move, collect them afterwards, and supply labels and seals for confidential files.",
      "Furniture install and clearance":
        "We can dismantle and rebuild desks, meeting tables and storage units, and clear old furniture you no longer need, with reuse and recycling wherever possible. See [office furniture clearance](/office-furniture-clearance-london).",
      "Dedicated move manager":
        "One person from Boxhubb is your point of contact from the first survey to the last crate. They work with your office manager, landlord and building management so nothing is missed.",
    },
    pricing: "Office move prices depend on the number of desks, the amount of IT and furniture, the timing (weekday or out of hours), building access at both ends and any crate hire or clearance.",
  },
  {
    slug: "/commercial-removals-london",
    name: "Commercial removals",
    icon: "truck",
    img: "office",
    group: "Business moves",
    card: "Relocations for studios, clinics, salons, warehouses and other businesses.",
    lead:
      "Not every business move is an office move. Boxhubb London relocates studios, clinics, salons, showrooms, small warehouses and workshops across London, with a plan built around your equipment, stock and opening hours. For desk based teams, see our [office removals](/office-removals-london) page.",
    sections: {
      "Businesses we move":
        "- Creative studios and photography studios.\n- Clinics, dental practices and consulting rooms.\n- Salons and beauty businesses.\n- Showrooms and galleries.\n- Small warehouses, workshops and stock rooms.\n- Charities, community spaces and places of worship.",
      "Planning and project management":
        "We start with a survey of both sites, then write a move plan covering timings, equipment, access and who does what. For bigger jobs we can phase the move over several days so you keep trading.",
      "Secure handling and confidentiality":
        "Confidential records, patient files and stock can be moved in sealed, numbered crates with a signed handover at each end. Our crews work discreetly and keep your premises tidy throughout.",
      "Storage for businesses":
        "Need somewhere for stock, spare furniture or archive boxes during the move? We can store it securely and deliver it when your new premises are ready. See [business storage](/business-storage-london).",
      "Why businesses choose Boxhubb":
        "London businesses choose Boxhubb for clear fixed quotes, out of hours availability and one contact who manages the whole relocation.",
    },
    pricing: "Commercial move prices depend on the type and amount of equipment, timing, access at both sites, and any storage or specialist handling.",
  },
  {
    slug: "/student-removals-london",
    name: "Student removals",
    icon: "cap",
    img: "manVan",
    group: "Home moves",
    card: "Halls to house shares and back home again, with storage between terms.",
    lead:
      "Boxhubb London helps students move into halls, out of halls, between house shares and back home for the summer. We keep student moves affordable with small van slots, shared bookings and storage by the box while you are away.",
    sections: {
      "Moving into or out of halls":
        "Halls of residence give set move in and move out slots. We book our arrival to match yours, carry everything to your room and leave the van free for the next student. Moving out at the end of the year? We can take things home, to your next house share or into storage.",
      "Summer and term storage":
        "Do not want to drag everything home for the summer? We collect your boxes, suitcases and small furniture, store them securely and bring them back to your new address at the start of term. See [student storage](/student-storage-london) and [storage by the box](/storage-by-the-box).",
      "Shared and small van slots":
        "Moving a few boxes and a bike? You do not need a big van. Book a short man and van slot, or share a booking with housemates who are moving on the same day.",
      "Universities we cover":
        "We move students at every London university and college, including those in Bloomsbury, Holborn, King's Cross, Whitechapel, Mile End, White City, Kingston and Greenwich. Tell us your halls or campus and we will check the access rules.",
      "Student moving checklist":
        "- Check your halls' move out date and room inspection rules.\n- Book your move early for June and September, the busiest months.\n- Use strong boxes and keep them light enough to carry.\n- Photograph your room before you leave for your deposit.\n- Keep your passport, laptop and chargers with you, not in the van.",
    },
    pricing: "Student move prices depend on how much you have, the van size, stairs and lifts at each address and whether you add storage.",
  },
  {
    slug: "/small-removals-london",
    name: "Small removals",
    icon: "box",
    img: "manVan",
    group: "Home moves",
    card: "Studios, bedsits and single rooms moved quickly and affordably.",
    lead:
      "Small moves deserve the same care as big ones. Boxhubb London moves studios, bedsits, single rooms and part loads quickly, with the right sized van and crew so you only pay for what you need.",
    sections: {
      "What counts as a small move":
        "A small move is usually a studio or bedsit, a single room in a shared house, or a handful of furniture items and boxes. If it fits in a medium or Luton van in one trip, it is a small move.",
      "Prices for small moves":
        "Small moves are usually priced by the hour or as a fixed job. You will know the price before you book, including any minimum time and travel. See our [London removal prices guide](/removal-prices-london) for typical costs.",
      "Bedsits and studios":
        "Bedsits and studios are often on upper floors with narrow stairs. We bring two movers so heavy items are carried safely, and we protect stairwells and doors on the way out.",
      "Moving a few items":
        "Only moving a sofa, a bed and some boxes? A [single item](/single-item-removals-london) or [man and van](/man-and-van-london) booking is often the quickest and cheapest way.",
      "Book a slot":
        "Tell us what you are moving, both postcodes and your preferred date in our [quote form](/get-a-quote). For same day help, call or WhatsApp us.",
    },
    pricing: "Small move prices depend on the van size, the time needed, stairs at either end and the distance.",
  },
  {
    slug: "/same-day-removals-london",
    name: "Same day removals",
    icon: "clock",
    img: "hero",
    group: "Home moves",
    card: "Short notice move or completion delay? We hold crews back for urgent jobs.",
    lead:
      "Need to move today or tomorrow? Boxhubb London keeps crews and vans available for same day and next day removals across London. Call us as early as you can and we will tell you straight away what we can do.",
    sections: {
      "How fast we can arrive":
        "If a crew is free, we can often be with you within a few hours of your call. Earlier calls give us more options, so ring first thing in the morning if you can. We will give you an arrival window and keep you updated.",
      "Emergency and urgent moves":
        "Leaks, landlord problems, a relationship ending or a chain falling through can all mean moving at short notice. We will not ask you to explain. We will just help you get your things out safely.",
      "Last minute moves after a tenancy ends":
        "If your tenancy ends sooner than expected, we can move you out on the day, take things to storage if your next home is not ready, and help with clearance of anything you are leaving behind. See [end of tenancy removals](/end-of-tenancy-removals-london).",
      "Pricing for short notice":
        "Same day jobs are priced in the same clear way as booked moves: by the hour or as a fixed price, agreed before we start. Short notice may limit which van sizes are free, so we will tell you your options on the phone.",
      "Call us now":
        "For same day help, calling is the fastest way. You can also WhatsApp us photos of what you need moving for a quick price.",
    },
    pricing: "Same day prices depend on what crews and vans are free, the amount you are moving, access and distance.",
  },
  {
    slug: "/weekend-and-evening-removals-london",
    name: "Weekend and evening removals",
    icon: "cal",
    img: "office",
    group: "Home moves",
    card: "Saturday, Sunday, evening and bank holiday moves for homes and businesses.",
    lead:
      "Not everyone can take a weekday off to move. Boxhubb London runs removals on Saturdays, Sundays, evenings and bank holidays, for homes and businesses, so your move fits around your life and your work.",
    sections: {
      "Saturday and Sunday moves":
        "Weekends are popular, especially Saturdays at the end of the month. Book early to get your preferred date. Sunday moves are often easier for parking in central areas.",
      "Evening slots":
        "Evening moves suit small flat moves, single items and office moves where the team leaves at five. We bring lighting where needed and keep noise to a minimum for neighbours.",
      "Bank holiday moves":
        "Bank holidays can be a good time to move because roads are quieter and you have an extra day to unpack. They are also busy for removal firms, so book well ahead.",
      "Out of hours office moves":
        "Business moves can start on Friday evening and finish by Sunday, so your team starts Monday in the new office. See [office removals](/office-removals-london).",
      "Pricing":
        "Weekend, evening and bank holiday moves may cost more than a midweek move because demand is higher. We show any difference clearly in your quote, so you can compare and choose.",
    },
  },
  {
    slug: "/long-distance-removals",
    name: "Long distance removals",
    icon: "truck",
    img: "longDistance",
    group: "Home moves",
    card: "From London to anywhere in the UK, with one crew from door to door.",
    lead:
      "Moving out of London? Boxhubb London runs long distance removals from London to anywhere in mainland Britain. The same crew packs, loads and drives your belongings door to door, with no transfers between vans and one fixed price agreed up front.",
    sections: {
      "Popular routes from London":
        "We regularly plan moves from London to Manchester, Birmingham, Bristol, Leeds, Edinburgh, Glasgow, Cardiff, Brighton, Oxford and Cambridge. See our route guides below for distances, journey times and local tips.",
      "How long distance moves work":
        "1. Free video survey so we know exactly what is going.\n2. Fixed quote, including fuel, tolls and crew time.\n3. Packing on the day before if you choose our packing service.\n4. Loading and travel with the same crew.\n5. Delivery and placing furniture in your new home, the same day or the next morning for longer journeys.",
      "Part loads and shared moves":
        "If you are moving a smaller amount, a part load can cut the cost by sharing a lorry with other customers going the same way. Delivery dates are more flexible. See [part load removals](/part-load-removals).",
      "Storage between homes":
        "If your new home is not ready, we can store your belongings in London and deliver them when you have the keys. See [storage during your move](/storage-during-your-move).",
    },
    pricing: "Long distance prices depend on the mileage, the amount you are moving, whether the move takes one day or two, access at both homes and any packing or storage.",
    needsConfirm: "Confirm Boxhubb runs UK wide moves directly (current site says London pickup, UK delivery).",
  },
  {
    slug: "/packing-services-london",
    name: "Packing service",
    icon: "tape",
    img: "packing",
    group: "Packing and specialist",
    card: "Full, part or fragile only packing with quality materials supplied.",
    lead:
      "Packing is the most time consuming part of any move. Boxhubb London's packing team can pack your whole home, just the fragile items, or anything in between, using quality materials and labelling every box by room.",
    sections: {
      "Full packing service":
        "Our team arrives the day before your move, or early on the day for smaller homes, and packs everything: kitchen, books, clothes, ornaments and electronics. Clothes go into wardrobe boxes on hangers. Every box is labelled with its room and contents.",
      "Part and fragile only packing":
        "Prefer to pack most things yourself? We can pack only the kitchen, the glassware and china, the pictures and mirrors, or the TV and electronics. It is a good way to save money while protecting the items most likely to break.",
      "Unpacking service":
        "We can unpack at your new home, put items into cupboards and take all the packaging away, so you can enjoy your first evening instead of opening boxes.",
      "Materials we use":
        "- Double walled cardboard boxes in several sizes.\n- Acid free packing paper and bubble wrap.\n- Wardrobe boxes, picture boxes and TV boxes.\n- Mattress and sofa covers.\n- Strong tape and clear labels.\n\nYou can also order [boxes and packing materials](/packing-materials-london) to pack yourself.",
      "Packing prices":
        "Packing is priced by the size of your home and the number of packers and hours needed, plus materials. We include it as a clear line in your quote, so you can see the cost of each option.",
    },
  },
  {
    slug: "/packing-materials-london",
    name: "Boxes and packing materials",
    icon: "box",
    img: "packing",
    group: "Packing and specialist",
    card: "Strong boxes, tape, paper, bubble wrap and covers delivered to your door.",
    lead:
      "Good boxes make a safer, faster move. Boxhubb London supplies strong moving boxes, tape, paper, bubble wrap and covers, delivered to your door before your move day.",
    sections: {
      "Box packs by home size":
        "Not sure how many boxes you need? Tell us your home size and we will suggest a pack. As a rough guide, a one bed flat needs around 20 to 30 boxes, and a three bed house needs 60 or more. Our guide on [how many boxes you need](/blog/how-many-boxes-do-i-need) goes room by room.",
      "Specialist boxes":
        "- Wardrobe boxes with a hanging rail.\n- Picture and mirror boxes.\n- TV boxes.\n- Book boxes, smaller so they stay light enough to lift.\n- Archive boxes for files and paperwork.",
      "Protective materials":
        "Packing paper for plates and glasses, bubble wrap for fragile pieces, stretch wrap for furniture, mattress covers, sofa covers and furniture blankets.",
      "Delivery and collection":
        "We can deliver materials a few days before your move, or bring them with the crew on the day if we are packing for you.",
      "Box reuse and recycling":
        "Our boxes are strong enough to use again. After your move, keep them for storage or ask us about collection so they can be reused or recycled.",
    },
  },
  {
    slug: "/furniture-removals-london",
    name: "Furniture removals",
    icon: "sofa",
    img: "house",
    group: "Man and van and furniture",
    card: "Sofas, beds, wardrobes and appliances collected and delivered across London.",
    lead:
      "Need a sofa, bed or wardrobe moved across London? Boxhubb London collects and delivers furniture of every size, wraps it to protect it, carries it in and places it in the room you choose.",
    sections: {
      "Furniture we move":
        "Sofas and armchairs, beds and mattresses, wardrobes and chests of drawers, dining tables and chairs, desks, bookcases, fridges, washing machines and garden furniture.",
      "Sofa and bed moves":
        "Big sofas and beds are the items most likely to get stuck on London stairs. We measure doorways and stairwells, take feet and legs off, and dismantle beds so they move safely. Read our guide on [moving a sofa through a narrow doorway](/blog/how-to-move-a-sofa-through-a-narrow-doorway).",
      "Marketplace collections":
        "Bought something on Facebook Marketplace, eBay or Gumtree? We collect it from the seller and deliver it to you. See [IKEA and marketplace collections](/ikea-collection-and-delivery-london).",
      "Dismantling and assembly":
        "We dismantle and reassemble beds, wardrobes and tables, and can build new flat pack furniture too. See [dismantling and assembly](/furniture-dismantling-and-assembly-london).",
      "Prices":
        "Furniture moves are priced by the item or by the hour, depending on how much you are moving. Stairs, distance and dismantling all affect the price, and you will know the cost before we arrive.",
    },
  },
  {
    slug: "/single-item-removals-london",
    name: "Single item removals",
    icon: "sofa",
    img: "manVan",
    group: "Man and van and furniture",
    card: "One sofa, one wardrobe, one appliance. Collected and delivered with care.",
    lead:
      "Sometimes you only need one thing moved. Boxhubb London moves single items across London, from a sofa or wardrobe to a fridge freezer or a piano stool, with two movers and a fully equipped van.",
    sections: {
      "Items we move most":
        "- Sofas and corner sofas.\n- Beds, mattresses and headboards.\n- Wardrobes and chests of drawers.\n- Fridge freezers and washing machines.\n- Dining tables and desks.\n- Mirrors, artwork and garden furniture.",
      "Fixed single item prices":
        "Single item moves are quoted as a fixed price for the job, based on the item, both addresses and access. Send us a photo on WhatsApp for the quickest quote.",
      "Stairs and tight access":
        "Tell us about stairs, lifts and narrow doors at both ends. We send two movers as standard for heavy items, so they can be carried safely.",
      "Book online":
        "Use our [quote form](/get-a-quote) and choose single item, or WhatsApp us a photo with both postcodes.",
    },
  },
  {
    slug: "/ikea-collection-and-delivery-london",
    name: "IKEA and marketplace collections",
    icon: "box",
    img: "manVan",
    group: "Man and van and furniture",
    card: "We collect from IKEA stores and online sellers and deliver to your door.",
    lead:
      "Bought furniture at IKEA, or found a bargain on eBay, Gumtree or Facebook Marketplace? Boxhubb London collects it for you, delivers it to your door and can build it too.",
    sections: {
      "IKEA store collections":
        "We collect from IKEA stores in and around London, including click and collect orders. Send us your order number and collection time and we will be there.",
      "Marketplace pickups":
        "We collect from private sellers across London. Agree the sale and a pickup time with the seller, send us the address and we will do the rest. We check the item for obvious damage before loading.",
      "Flat pack assembly":
        "Our crew can assemble flat pack furniture at your home and take the packaging away. See [dismantling and assembly](/furniture-dismantling-and-assembly-london).",
      "Prices":
        "Collections are priced as a fixed job, based on the size of the order, the distance and any assembly. You will know the price before we set off.",
    },
  },
  {
    slug: "/furniture-dismantling-and-assembly-london",
    name: "Furniture dismantling and assembly",
    icon: "tool",
    img: "house",
    group: "Packing and specialist",
    card: "Beds, wardrobes and desks taken apart, fixings bagged and rebuilt.",
    lead:
      "London stairwells and doorways are not built for modern furniture. Boxhubb London dismantles beds, wardrobes, tables and desks before your move, keeps every fixing safe and rebuilds them at your new home.",
    sections: {
      "What we dismantle":
        "Bed frames and bunk beds, wardrobes, dining tables, desks and office furniture, cot beds, shelving units and large mirrors.",
      "Flat pack assembly":
        "We also build new flat pack furniture from IKEA and other retailers, and take the packaging away for recycling.",
      "Wall fixing and safety":
        "Tall furniture such as wardrobes and bookcases should be fixed to the wall, especially in homes with children. We can refit anti tip brackets when we rebuild.",
      "Add to your move":
        "Basic dismantling and reassembly of beds and tables is included with our [house removals](/house-removals-london). Larger jobs can be added to any move or booked on their own.",
    },
  },
  {
    slug: "/piano-removals-london",
    name: "Piano removals",
    icon: "piano",
    img: "fineArt",
    group: "Packing and specialist",
    card: "Upright, digital and grand pianos moved with the right equipment.",
    lead:
      "Pianos are heavy, delicate and awkward to move. Boxhubb London moves upright, digital and grand pianos across London with piano boards, skids, straps and a crew trained to carry them safely.",
    sections: {
      "Upright pianos":
        "Upright pianos usually weigh between 150kg and 300kg. We wrap them, strap them to a piano trolley and carry them with at least three movers. Stairs are planned carefully, step by step.",
      "Grand and baby grand pianos":
        "Grand pianos are moved on their side on a piano board. The legs and lyre are removed, wrapped and refitted at your new home.",
      "Stairs and crane lifts":
        "Where a piano cannot go up or down the stairs safely, a window lift or crane may be needed. We check this during the survey and tell you before quoting.",
      "Piano storage":
        "We can store your piano in our secure storage until your new home is ready.",
      "Piano removal prices":
        "Piano prices depend on the type of piano, the number of steps at each address and whether special lifting equipment is needed. We give a fixed price once we know the access.",
    },
    needsConfirm: "Confirm Boxhubb has piano boards, skids and trained handlers before publishing.",
  },
  {
    slug: "/fine-art-and-antique-removals-london",
    name: "Fine art and antiques",
    icon: "shield",
    img: "fineArt",
    group: "Packing and specialist",
    card: "Paintings, mirrors and antique furniture wrapped and crated with care.",
    lead:
      "Fine art, mirrors and antique furniture need more than a blanket and a strap. Boxhubb London wraps valuable pieces in acid free materials, crates them where needed and lists them on a detailed inventory before they leave your home.",
    sections: {
      "Custom wrapping and crating":
        "We wrap paintings in acid free tissue and bubble wrap, then pack them in picture boxes or made to measure crates. Sculptures and fragile objects are packed with foam and corner protection.",
      "Paintings and mirrors":
        "Paintings and large mirrors are carried upright and never stacked flat. They travel strapped to the side of the van, away from heavier furniture.",
      "Antique furniture":
        "Antique furniture is wrapped in soft blankets and stretch wrap, with extra protection for corners, legs and polished surfaces. Drawers are emptied and secured.",
      "Insurance for high value items":
        "If you have items worth more than the standard cover, tell us before the move. We will list them on your inventory and explain your options for extra cover. See [insurance and guarantees](/insurance-and-guarantees).",
      "Storage":
        "Valuable items can be stored securely while you renovate, move or travel. See [storage during your move](/storage-during-your-move).",
    },
  },
  {
    slug: "/heavy-item-removals-london",
    name: "Heavy item removals",
    icon: "truck",
    img: "house",
    group: "Packing and specialist",
    card: "Safes, gym equipment, appliances and garden items moved safely.",
    lead:
      "Some items are simply too heavy for a standard move. Boxhubb London moves safes, gym equipment, large appliances and garden items with the right crew size, the right equipment and a plan for every step.",
    sections: {
      "Safes and cabinets":
        "Safes and filing cabinets are moved on heavy duty trolleys with extra crew. We need the weight, size and any fixings before quoting.",
      "Gym equipment":
        "Treadmills, cross trainers, multi gyms and weights are dismantled where possible, then wrapped and moved. Free weights are packed in strong crates.",
      "Appliances and disconnection":
        "American fridge freezers, washing machines and range cookers are moved upright and protected. Gas and plumbed appliances must be disconnected by a qualified person before we arrive.",
      "Hot tubs and garden items":
        "Hot tubs, garden statues, planters and large garden furniture need careful planning, especially where they have to pass through a house. We check access during the survey.",
      "Access planning":
        "For every heavy item we check the route from where it stands to the van, including steps, doorways, floors and lifts. If it cannot be moved safely, we will say so and suggest an alternative.",
    },
  },
  {
    slug: "/storage-during-your-move",
    name: "Storage during your move",
    icon: "key",
    img: "storage",
    group: "Storage",
    card: "A gap between homes? We collect, store and deliver when you are ready.",
    lead:
      "Completion dates do not always line up. Boxhubb London combines your removal with secure storage: we collect your belongings, keep them safe for as long as you need and deliver them to your new home when you are ready.",
    sections: {
      "How move plus storage works":
        "1. We pack and load your home as normal.\n2. Your belongings go into secure storage, listed on an inventory.\n3. When your new home is ready, we deliver everything and place it room by room.\n\nThere is no need to hire a van, visit a storage unit or carry anything yourself.",
      "Short and long term storage":
        "Store for a few days between completions, a few weeks while you renovate, or months while you travel or look for the right home. See [short term storage](/short-term-storage-london) and [long term storage](/long-term-storage-london).",
      "Storage by the box":
        "Only need to store a few things? With [storage by the box](/storage-by-the-box) you pay only for the boxes you store.",
      "Security and insurance":
        "Your belongings are stored in a monitored facility with controlled access. Ask us about the insurance options for stored goods.",
    },
  },
  {
    slug: "/storage-by-the-box",
    name: "Storage by the box",
    icon: "box",
    img: "storage",
    group: "Storage",
    card: "Pay only for the space you use. We collect your boxes and bring them back.",
    lead:
      "Storage by the box is the simple way to store a few things in London. You pay only for the boxes you store. We drop off strong boxes, collect them when they are packed, keep them safe and bring them back whenever you ask.",
    sections: {
      "How it works":
        "1. Book online and choose how many boxes you need.\n2. We deliver empty boxes to your door, or you use your own.\n3. You pack and we collect them at a time that suits you.\n4. Your boxes are stored securely.\n5. Ask for any box back and we deliver it to your door.",
      "Prices per box":
        "You pay a monthly price per box, so a few boxes cost much less than a whole storage unit. Collection and return delivery are priced separately and shown in your quote.",
      "What you can store":
        "Clothes, books, toys, documents, kitchenware, seasonal items, sports kit and suitcases. We cannot store food, liquids, flammable items, valuables such as cash or jewellery, or anything illegal. See [what you cannot put in storage](/blog/what-can-you-not-put-in-storage).",
      "Collection and return":
        "We collect from anywhere in London. Return delivery can be to any London address, or anywhere in the UK on request.",
    },
  },
  {
    slug: "/luggage-storage-london",
    name: "Luggage storage",
    icon: "key",
    img: "storage",
    group: "Storage",
    card: "Suitcases collected from hotels, homes and stations, stored and returned.",
    lead:
      "Boxhubb London stores suitcases and luggage for travellers, students and business visitors. We collect from your hotel, home or another London address, store your bags securely and deliver them back when you need them.",
    sections: {
      "Collection from hotels and airports":
        "We collect luggage from hotels, homes, offices and other London addresses. Tell us the address, time and number of bags when you book.",
      "How long you can store":
        "Store for a few days, weeks or months. It suits travellers between trips, students between terms and anyone moving in stages.",
      "Prices":
        "Luggage storage is priced per bag and by how long you store, plus collection and return. You will see the full price before you book.",
      "Security":
        "Bags are labelled, logged and stored in a monitored facility with controlled access.",
    },
  },
  {
    slug: "/business-storage-london",
    name: "Business storage",
    icon: "office",
    img: "storage",
    group: "Storage",
    card: "Archive boxes, stock, furniture and IT stored with collection and delivery.",
    lead:
      "Office space in London is expensive. Boxhubb London stores archive boxes, stock, spare furniture and IT equipment for businesses, with collection from your premises and delivery back when you need it.",
    sections: {
      "What businesses store":
        "Archive boxes and records, retail stock, marketing materials, spare desks and chairs, IT equipment, exhibition stands and seasonal items.",
      "Archive and document storage":
        "Files and records are stored in labelled archive boxes, logged so you can ask for a single box back. See [document storage](/document-storage-london).",
      "Stock storage":
        "Retailers and online sellers can store overflow stock with us and ask for deliveries as needed.",
      "Collection and delivery":
        "We collect from your office, shop or warehouse and deliver back to any London address, or anywhere in the UK on request.",
      "Pricing":
        "Business storage is priced by the space or number of boxes you use, plus collection and delivery. We give a clear monthly price before you start.",
    },
  },
  {
    slug: "/house-clearance-london",
    name: "House clearance",
    icon: "home",
    img: "house",
    group: "Clearance and add ons",
    card: "Unwanted furniture and household items cleared, reused and recycled.",
    lead:
      "Moving is the best time to clear what you no longer need. Boxhubb London clears unwanted furniture, household items and rubbish from homes across London, and passes on as much as possible for reuse and recycling.",
    sections: {
      "What we clear":
        "Furniture, mattresses, white goods, garden items, loft and garage contents, and general household items. We cannot take hazardous waste such as asbestos, chemicals or gas bottles.",
      "Recycling and donation":
        "Items in good condition go to charities and reuse projects where possible. Metals, wood and cardboard are recycled. Only what cannot be reused goes to licensed disposal.",
      "Licensed waste carriers":
        "In England, anyone who carries waste for a business or a householder must be registered as a waste carrier. You can check a carrier on the [GOV.UK public register](https://environment.data.gov.uk/public-register/view/search-waste-carriers-brokers). Ask us for our registration details before booking.",
      "Clearance with your move":
        "Combine clearance with your removal: we move what you are keeping and clear what you are not, in one visit.",
      "Prices":
        "Clearance is priced by the volume of items and the access, plus any disposal fees for items such as mattresses and fridges.",
    },
    needsConfirm: "Needs Boxhubb's waste carrier registration (or a licensed partner) before publishing.",
  },
  {
    slug: "/end-of-tenancy-removals-london",
    name: "End of tenancy removals",
    icon: "key",
    img: "flat",
    group: "Clearance and add ons",
    card: "Move out on time, clear what is left and hand the keys back with confidence.",
    lead:
      "The end of a tenancy is a race against the clock. Boxhubb London moves you out on time, clears anything you are leaving behind and helps you hand back the keys in good shape, so you have the best chance of getting your full deposit back.",
    sections: {
      "Move out timeline":
        "- Four weeks before: book your removal and check your inventory.\n- Two weeks before: book cleaning and any repairs.\n- One week before: pack and arrange clearance of unwanted items.\n- Move day: we move you out, then the cleaners go in.\n- Key handover: check out with the agent or landlord.",
      "Removals plus cleaning":
        "We can coordinate your move with an end of tenancy cleaning partner, so the cleaners start as soon as the van is loaded.",
      "Clearance of unwanted items":
        "Anything you do not want to take can be cleared on the same day. See [house clearance](/house-clearance-london).",
      "Key handover":
        "Take dated photos of every room once it is empty and clean. They help if there is a dispute about your deposit. Our [end of tenancy checklist](/blog/end-of-tenancy-checklist-london) has more tips.",
      "Landlord friendly":
        "We also work for landlords and letting agents on tenancy changeovers. See [landlords and letting agents](/sectors/landlords-and-letting-agents).",
    },
  },
  {
    slug: "/elderly-and-downsizing-removals-london",
    name: "Elderly and downsizing removals",
    icon: "heart",
    img: "team",
    group: "Home moves",
    card: "Patient, respectful moves for people downsizing or moving into care.",
    lead:
      "Leaving a long term family home is an emotional move. Boxhubb London helps older people and their families downsize, move into retirement housing or care, with patient crews who take their time and keep everyone informed.",
    sections: {
      "Help with sorting and decluttering":
        "We can help decide what goes to the new home, what goes to family, what goes to charity and what is cleared. A floor plan of the new home helps us work out what will fit.",
      "Packing and labelling":
        "Our team packs carefully and labels clearly, so familiar things are easy to find on the first night.",
      "Moving into care or retirement homes":
        "Care homes and retirement developments often have set move in times and rules about furniture. We contact them before the move and set up the room so it feels like home straight away.",
      "Clearance of the old home":
        "Once the move is done, we can clear what is left so the property is ready for sale or handover. See [house clearance](/house-clearance-london).",
      "Family liaison":
        "We keep family members updated by phone or WhatsApp, even if they live far away.",
    },
  },
  {
    slug: "/it-relocation-london",
    name: "IT relocation",
    icon: "tool",
    img: "office",
    group: "Business moves",
    card: "Computers, screens, printers and servers disconnected, packed and reconnected.",
    lead:
      "Your IT is the most important part of an office move. Boxhubb London packs computers, screens, printers and comms equipment in anti static materials, labels every cable and works with your IT team so you are back online fast.",
    sections: {
      "Audit and labelling":
        "Before the move we list every device and label it with its new desk number, so each workstation is set up in the right place.",
      "Anti static packing":
        "Computers and screens are packed in anti static bags and padded crates. Screens travel upright in dedicated crates.",
      "Server and comms moves":
        "Servers and network kit are moved in coordination with your IT provider, who handles shutdown and restart. We handle the careful packing, transport and positioning.",
      "Reconnection support":
        "We reconnect desktops, screens and peripherals to the labelled cables so your team can log in on the first morning. Network set up is handled by your IT provider.",
      "Secure disposal":
        "Old equipment you no longer need can be passed to a certified IT recycling partner, with data destruction certificates on request.",
    },
  },
  {
    slug: "/shop-removals-london",
    name: "Shop and retail removals",
    icon: "shop",
    img: "office",
    group: "Business moves",
    card: "Stock, shelving and fixtures moved out of hours so you keep trading.",
    lead:
      "A shop move has to happen fast and out of hours. Boxhubb London moves stock, shelving, fixtures and display pieces at night or on Sundays, so you close for as little time as possible.",
    sections: {
      "Out of hours store moves":
        "We move retail stores after closing, overnight or on quieter days, so trading continues during the move.",
      "Stock and display handling":
        "Stock is packed and labelled by category, and display pieces, mannequins and glass shelving are wrapped and protected.",
      "Pop up and fit out support":
        "We deliver and collect furniture and fixtures for pop up shops, launches and refits across London.",
      "Storage for stock":
        "Overflow stock and seasonal displays can be stored with us and delivered when needed. See [business storage](/business-storage-london).",
    },
  },
  {
    slug: "/office-furniture-clearance-london",
    name: "Office furniture clearance",
    icon: "office",
    img: "office",
    group: "Business moves",
    card: "Old desks, chairs and storage cleared, with reuse and recycling first.",
    lead:
      "Moving, downsizing or refitting an office? Boxhubb London clears old desks, chairs, storage and equipment, out of hours if needed, and sends as much as possible for reuse and recycling.",
    sections: {
      "What we clear":
        "Desks, chairs, meeting tables, filing cabinets, lockers, kitchen items, partition screens and general office waste.",
      "Recycling and reuse":
        "Good quality furniture goes to resale, charity and reuse schemes where possible. Metal and wood are recycled.",
      "Secure data disposal":
        "Confidential paper can be shredded, and old IT can go to a certified recycling partner, with certificates on request.",
      "Out of hours clearance":
        "We clear offices in the evening or at the weekend, so your team is not disturbed.",
      "Prices":
        "Clearance is priced by volume, access and disposal fees. We give a fixed price after a survey or photos.",
    },
  },
];

export const serviceBySlug = new Map(services.map((s) => [s.slug, s]));
