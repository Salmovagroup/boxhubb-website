import type { ServiceCopy } from "@/content/services";

/** Long distance route pages. Distances and times come from the page plan; local guides are written per city. */
export type Route = {
  slug: string;
  city: string;
  miles: string;
  time: string;
  road: string;
  overnight: boolean;
  living: string;
  neighbourhoods: string[];
  council?: { name: string; url: string };
};

export const routes: Route[] = [
  {
    slug: "/removals-london-to-manchester",
    city: "Manchester",
    miles: "about 200 miles",
    time: "4 to 5 hours by van",
    road: "M1 and M6, or the M40 and M6 depending on traffic",
    overnight: false,
    living:
      "Manchester gives Londoners big city life with lower rents and house prices. The city centre has a growing number of apartments, while families often look at Didsbury, Chorlton, Sale and Altrincham. The Metrolink tram network links most of the popular neighbourhoods.",
    neighbourhoods: ["Didsbury", "Chorlton", "Ancoats", "Salford Quays", "Sale"],
  },
  {
    slug: "/removals-london-to-birmingham",
    city: "Birmingham",
    miles: "about 120 miles",
    time: "3 hours by van",
    road: "M40 or M1 and M6",
    overnight: false,
    living:
      "Birmingham is the UK's second largest city, with a busy city centre, canal side apartments and leafy suburbs. Popular areas for movers from London include Moseley, Harborne, Edgbaston and the Jewellery Quarter. Fast trains to Euston make it easy to stay in touch with London.",
    neighbourhoods: ["Moseley", "Harborne", "Edgbaston", "Jewellery Quarter", "Sutton Coldfield"],
  },
  {
    slug: "/removals-london-to-bristol",
    city: "Bristol",
    miles: "about 120 miles",
    time: "3 hours by van",
    road: "M4",
    overnight: false,
    living:
      "Bristol is one of the most popular cities for people leaving London, with a creative scene, the harbourside and easy access to the countryside. Clifton, Redland, Bishopston and Southville are well known areas. Many streets are steep and narrow, which matters for removal vans.",
    neighbourhoods: ["Clifton", "Redland", "Bishopston", "Southville", "Bedminster"],
    council: { name: "Bristol City Council", url: "https://www.bristol.gov.uk/" },
  },
  {
    slug: "/removals-london-to-leeds",
    city: "Leeds",
    miles: "about 195 miles",
    time: "4 to 5 hours by van",
    road: "M1",
    overnight: false,
    living:
      "Leeds offers a lively city centre, large universities and good value family homes. Headingley, Chapel Allerton, Roundhay and Horsforth are popular, and the Yorkshire Dales are within easy reach.",
    neighbourhoods: ["Headingley", "Chapel Allerton", "Roundhay", "Horsforth", "Meanwood"],
  },
  {
    slug: "/removals-london-to-liverpool",
    city: "Liverpool",
    miles: "about 215 miles",
    time: "5 hours by van",
    road: "M1 and M6, then the M62",
    overnight: false,
    living:
      "Liverpool combines a historic waterfront with some of the most affordable city living in England. The Baltic Triangle and the Georgian Quarter attract younger movers, while families look at Allerton, Woolton and Crosby.",
    neighbourhoods: ["Georgian Quarter", "Baltic Triangle", "Allerton", "Woolton", "Crosby"],
  },
  {
    slug: "/removals-london-to-edinburgh",
    city: "Edinburgh",
    miles: "about 405 miles",
    time: "8 to 9 hours by van",
    road: "A1(M) and the A1",
    overnight: true,
    living:
      "Edinburgh is a compact capital with a historic Old Town, Georgian New Town and seaside Portobello. Buying a home in Scotland works differently from England, with offers over a home report valuation and missives instead of exchange. Many tenement flats have shared stairs and no lift, which affects how we plan the move.",
    neighbourhoods: ["Stockbridge", "Leith", "Bruntsfield", "Marchmont", "Portobello"],
  },
  {
    slug: "/removals-london-to-glasgow",
    city: "Glasgow",
    miles: "about 415 miles",
    time: "8 to 9 hours by van",
    road: "M1, M6 and M74",
    overnight: true,
    living:
      "Glasgow is Scotland's largest city, known for its music, architecture and friendly neighbourhoods. The West End, Finnieston, Shawlands and Dennistoun are popular with people moving from London. Like Edinburgh, many homes are tenement flats with communal stairs.",
    neighbourhoods: ["West End", "Finnieston", "Shawlands", "Dennistoun", "Merchant City"],
  },
  {
    slug: "/removals-london-to-cardiff",
    city: "Cardiff",
    miles: "about 150 miles",
    time: "3 to 4 hours by van",
    road: "M4",
    overnight: false,
    living:
      "Cardiff is a compact capital city with a waterfront at Cardiff Bay, large parks and good value homes. Pontcanna, Canton, Roath and Penarth are popular. The Severn crossings have been toll free since December 2018, which helps keep the cost of the journey down.",
    neighbourhoods: ["Pontcanna", "Canton", "Roath", "Cardiff Bay", "Penarth"],
  },
  {
    slug: "/removals-london-to-brighton",
    city: "Brighton",
    miles: "about 55 miles",
    time: "2 hours by van",
    road: "M23 and A23",
    overnight: false,
    living:
      "Brighton and Hove is the classic move to the coast for Londoners. Regency terraces, steep streets and controlled parking zones make access planning important. Kemptown, Hove, Preston Park and the North Laine are popular areas.",
    neighbourhoods: ["Hove", "Kemptown", "Preston Park", "North Laine", "Hanover"],
    council: { name: "Brighton and Hove City Council", url: "https://www.brighton-hove.gov.uk/" },
  },
  {
    slug: "/removals-london-to-oxford",
    city: "Oxford",
    miles: "about 60 miles",
    time: "2 hours by van",
    road: "M40",
    overnight: false,
    living:
      "Oxford is a historic university city with narrow streets and strict traffic rules in the centre, so we always check access first. Jericho, Summertown, Headington and Cowley are popular, and many movers choose nearby villages for more space.",
    neighbourhoods: ["Jericho", "Summertown", "Headington", "Cowley", "Botley"],
    council: { name: "Oxford City Council", url: "https://www.oxford.gov.uk/" },
  },
  {
    slug: "/removals-london-to-cambridge",
    city: "Cambridge",
    miles: "about 60 miles",
    time: "2 hours by van",
    road: "M11",
    overnight: false,
    living:
      "Cambridge is a compact university city with a busy science and tech sector. Mill Road, Chesterton, Trumpington and the new developments at Eddington and Great Kneighton are popular. The city centre has limited vehicle access, so we plan the loading point in advance.",
    neighbourhoods: ["Mill Road", "Chesterton", "Trumpington", "Romsey", "Newnham"],
  },
  {
    slug: "/removals-london-to-newcastle",
    city: "Newcastle",
    miles: "about 285 miles",
    time: "6 hours by van",
    road: "A1(M)",
    overnight: true,
    living:
      "Newcastle offers a lively city centre on the Tyne, good value homes and the Northumberland coast on the doorstep. Jesmond, Heaton, Gosforth and Tynemouth are popular with people moving from London.",
    neighbourhoods: ["Jesmond", "Heaton", "Gosforth", "Ouseburn", "Tynemouth"],
  },
  {
    slug: "/removals-london-to-nottingham",
    city: "Nottingham",
    miles: "about 130 miles",
    time: "3 hours by van",
    road: "M1",
    overnight: false,
    living:
      "Nottingham has two universities, a compact city centre and good value family homes. West Bridgford, Beeston, The Park and Sherwood are popular areas.",
    neighbourhoods: ["West Bridgford", "Beeston", "The Park", "Sherwood", "Mapperley"],
  },
  {
    slug: "/removals-london-to-sheffield",
    city: "Sheffield",
    miles: "about 170 miles",
    time: "4 hours by van",
    road: "M1",
    overnight: false,
    living:
      "Sheffield is known for its hills, green spaces and the Peak District on its doorstep. Ecclesall Road, Nether Edge, Crookes and Kelham Island are popular. Steep roads are common, which affects van size and parking.",
    neighbourhoods: ["Ecclesall", "Nether Edge", "Crookes", "Kelham Island", "Walkley"],
  },
  {
    slug: "/removals-london-to-southampton",
    city: "Southampton",
    miles: "about 80 miles",
    time: "2 to 3 hours by van",
    road: "M3",
    overnight: false,
    living:
      "Southampton is a port city with good value homes, two universities and quick access to the New Forest. Portswood, Bassett, Shirley and Ocean Village are popular areas.",
    neighbourhoods: ["Portswood", "Bassett", "Shirley", "Ocean Village", "Highfield"],
  },
];

export const routeBySlug = new Map(routes.map((r) => [r.slug, r]));

export const extraLongDistance: ServiceCopy[] = [
  {
    slug: "/part-load-removals",
    name: "Part load removals",
    icon: "truck",
    img: "longDistance",
    group: "Home moves",
    card: "Share a lorry and the cost on long distance moves.",
    lead:
      "A part load removal means your belongings share a lorry with other customers heading the same way. You pay for the space you use rather than a whole vehicle, which can make a long distance move much cheaper.",
    sections: {
      "How part load removals work":
        "We collect your items in London, wrap and label them, and load them alongside other customers' belongings. The lorry then delivers to each address along the route.",
      "Who part loads suit":
        "- People moving a small flat or a room's worth of furniture.\n- Students and young professionals relocating for work.\n- Anyone with flexible dates who wants to save money.",
      "Delivery windows":
        "Because the lorry serves several customers, collection and delivery happen within a window of a few days rather than on a fixed date. If you need a fixed date, a dedicated [long distance removal](/long-distance-removals) is better.",
      "Prices compared with a full load":
        "A part load is usually cheaper than a full load because the cost of the lorry, fuel and crew is shared. The saving is bigger on longer routes.",
      "Storage while you wait":
        "If your new home is not ready, we can hold your items in storage until the next run. See [storage during your move](/storage-during-your-move).",
    },
    needsConfirm: "Confirm Boxhubb can run shared loads.",
  },
  {
    slug: "/european-removals",
    name: "European removals",
    icon: "truck",
    img: "longDistance",
    group: "Home moves",
    card: "Moves from London to Europe, with help on customs paperwork.",
    lead:
      "Moving from London to Europe needs more planning since Brexit, with inventories and customs paperwork for your household goods. Boxhubb London can help you plan a European removal, from packing to delivery.",
    sections: {
      "Countries we move to":
        "Popular destinations from London include France, Spain, Portugal, the Netherlands, Belgium, Germany, Ireland and Italy. Tell us the destination and we will confirm what is possible.",
      "Customs and paperwork after Brexit":
        "Household goods moving from the UK to the EU now need customs paperwork, usually including a detailed inventory and proof of your new residence. Each country has its own rules for relief from import duty on personal belongings. Check the rules for your destination on [GOV.UK living abroad guides](https://www.gov.uk/government/collections/living-in-guides) before you book.",
      "Packing for long journeys":
        "European moves often involve ferries or tunnels and longer journeys, so we pack with extra protection and a full inventory.",
      "Journey times":
        "Journeys to northern France and Belgium can be done in a day. Spain, Portugal and Italy usually take several days.",
      "Prices":
        "European move prices depend on the destination, the volume, whether you choose a dedicated or shared load, and customs handling. We give a full written quote.",
    },
    needsConfirm: "Only publish if Boxhubb offers European moves directly or through a partner.",
  },
];
