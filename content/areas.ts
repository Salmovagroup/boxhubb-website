/**
 * Local knowledge for every area page. Each entry is written for that area only, so no two
 * area pages share the same copy (Google helpful content and the sheet's "no find and replace" rule).
 */

export type RegionKey = "central-london" | "north-london" | "south-london" | "east-london" | "west-london";

export type Area = {
  slug: string; // the part after /areas/
  name: string;
  region: RegionKey;
  borough: string;
  postcodes: string[];
  intro: string;
  homes: string; // the kind of homes and moves we see
  access: string[]; // local access, parking and timing tips
  council: { name: string; url: string };
  nearby: string[]; // other area slugs
};

export type Region = {
  slug: RegionKey;
  name: string;
  short: string;
  postcodes: string;
  intro: string;
  access: string[];
  boroughs: string[];
};

export const regions: Region[] = [
  {
    slug: "central-london",
    name: "Central London",
    short: "Central",
    postcodes: "WC, EC, W1 and SW1",
    intro:
      "Central London moves are short in miles and long in planning. Most streets sit inside a controlled parking zone, many are red routes, and the whole area falls inside the Congestion Charge zone. Mansion blocks, mews houses and serviced apartments often have their own rules on lift bookings and moving hours.",
    access: [
      "We check the Congestion Charge and ULEZ for every central job and build them into your fixed price, so there is no surprise charge later.",
      "Most mansion blocks and serviced buildings ask for a lift booking and a certificate of insurance. Tell us the building manager's details and we will arrange both.",
      "Loading on red routes is only allowed in marked bays at set times. We plan the arrival time around those windows.",
      "Where there is no legal place to stop, we apply to the council for a parking bay suspension well before the move.",
    ],
    boroughs: ["City of Westminster", "City of London", "Camden", "Kensington and Chelsea"],
  },
  {
    slug: "north-london",
    name: "North London",
    short: "North",
    postcodes: "N, NW and EN",
    intro:
      "North London mixes Victorian and Edwardian terraces, converted flats, hilltop villages and leafy suburbs out towards Hertfordshire. Moves here are often about steep roads, narrow staircases in conversions and busy controlled parking zones in Camden, Islington and Haringey.",
    access: [
      "Hampstead, Highgate and Muswell Hill have steep roads. We send vans with good handbrakes, chocks and a crew used to loading on a slope.",
      "Converted flats often have tight turns on the stairs. We check sofa and wardrobe sizes against the staircase during the survey.",
      "Camden, Islington and Haringey run busy controlled parking zones. We arrange bay suspensions where the van cannot park legally.",
      "Further out in Barnet and Enfield, driveways are common, which usually makes for quicker loading.",
    ],
    boroughs: ["Camden", "Islington", "Haringey", "Barnet", "Enfield"],
  },
  {
    slug: "south-london",
    name: "South London",
    short: "South",
    postcodes: "SE, SW and CR",
    intro:
      "South London takes in Victorian terraces between the commons, mansion blocks in Streatham and Battersea, river towers at Nine Elms and family houses towards Croydon and Bromley. It is one of the busiest parts of London for flat shares and first home moves.",
    access: [
      "Clapham, Brixton and Balham have dense controlled parking zones with short pay and display limits. A suspension is often worth it for a full day move.",
      "New towers at Nine Elms and Battersea need a service lift and loading bay booking. We liaise with the concierge for you.",
      "Many period conversions have a shared hallway. We protect floors, banisters and door frames before anything is carried.",
      "For moves out to Surrey and Kent, we plan the route to avoid the worst of the A3, A23 and A21 traffic.",
    ],
    boroughs: ["Lambeth", "Wandsworth", "Southwark", "Lewisham", "Merton", "Croydon", "Bromley", "Royal Borough of Greenwich"],
  },
  {
    slug: "east-london",
    name: "East London",
    short: "East",
    postcodes: "E, IG and RM",
    intro:
      "East London is where warehouse lofts, canal side flats and brand new towers sit next to classic terraced streets. Canary Wharf and Stratford have large managed estates with their own delivery rules, while Walthamstow, Leyton and Ilford are full of growing families moving up a size.",
    access: [
      "Canary Wharf and the Olympic Park estates often need a delivery slot or permit booked through the estate management team.",
      "Warehouse conversions in Hackney and Shoreditch can have goods lifts with size limits. We measure large pieces before move day.",
      "Terraced streets in Walthamstow and Leyton are narrow, so we choose the van size to suit the road, not just the load.",
      "For moves out to Essex we can run a larger lorry, as roads and driveways open up past Ilford and Romford.",
    ],
    boroughs: ["Hackney", "Tower Hamlets", "Newham", "Waltham Forest", "Redbridge", "Havering"],
  },
  {
    slug: "west-london",
    name: "West London",
    short: "West",
    postcodes: "W, TW, HA and UB",
    intro:
      "West London covers stucco townhouses in Notting Hill, riverside homes in Chiswick and Putney, busy flat markets in Shepherd's Bush and Acton, and larger family houses in Ealing, Richmond and Harrow. Heathrow and the M4 make it a common starting point for moves abroad or out to the Thames Valley.",
    access: [
      "Notting Hill and Kensington mews houses have narrow cobbled entrances. We often use a smaller van and shuttle to a larger one.",
      "Hammersmith and Fulham has a dense controlled parking zone. We book bay suspensions in advance for full house moves.",
      "Richmond and Kingston have many listed and period homes. We bring extra floor and door frame protection as standard.",
      "Moves near Heathrow are timed to avoid airport traffic on the A4 and M4.",
    ],
    boroughs: ["Hammersmith and Fulham", "Kensington and Chelsea", "Ealing", "Hounslow", "Richmond upon Thames", "Kingston upon Thames", "Brent", "Harrow"],
  },
];

const c = (name: string, url: string) => ({ name, url });
const WESTMINSTER = c("Westminster City Council", "https://www.westminster.gov.uk/");
const CAMDEN = c("Camden Council", "https://www.camden.gov.uk/");
const RBKC = c("Royal Borough of Kensington and Chelsea", "https://www.rbkc.gov.uk/");
const HARINGEY = c("Haringey Council", "https://www.haringey.gov.uk/");
const BARNET = c("Barnet Council", "https://www.barnet.gov.uk/");
const HACKNEY = c("Hackney Council", "https://hackney.gov.uk/");
const TOWER_HAMLETS = c("Tower Hamlets Council", "https://www.towerhamlets.gov.uk/");
const WALTHAM_FOREST = c("Waltham Forest Council", "https://www.walthamforest.gov.uk/");
const WANDSWORTH = c("Wandsworth Council", "https://www.wandsworth.gov.uk/");
const LAMBETH = c("Lambeth Council", "https://www.lambeth.gov.uk/");
const LBHF = c("Hammersmith and Fulham Council", "https://www.lbhf.gov.uk/");
const HOUNSLOW = c("Hounslow Council", "https://www.hounslow.gov.uk/");
const EALING = c("Ealing Council", "https://www.ealing.gov.uk/");

export const areas: Area[] = [
  // Central London
  {
    slug: "westminster",
    name: "Westminster",
    region: "central-london",
    borough: "City of Westminster",
    postcodes: ["SW1A", "SW1E", "SW1H", "SW1P", "SW1V"],
    intro:
      "Moving in Westminster means working around red routes, the Congestion Charge zone and some of the busiest pavements in the country. Our crews plan each Westminster move around loading windows and building rules, so the day runs on time.",
    homes:
      "We mostly move people in and out of mansion blocks around Victoria and Pimlico, serviced apartments near St James's Park and offices close to Whitehall. Many buildings have a porter or concierge who needs to approve the move in advance.",
    access: [
      "Westminster has strict rules on where vans can wait. We check the street for red routes and loading bays before quoting.",
      "Mansion blocks in Pimlico and Victoria usually need a lift booking and a certificate of insurance. We send both to the managing agent.",
      "The Congestion Charge applies on most days, so we include it in your fixed price.",
      "Where no bay is close enough, we apply to Westminster City Council for a parking suspension.",
    ],
    council: WESTMINSTER,
    nearby: ["mayfair", "marylebone", "covent-garden", "chelsea", "knightsbridge"],
  },
  {
    slug: "mayfair",
    name: "Mayfair",
    region: "central-london",
    borough: "City of Westminster",
    postcodes: ["W1J", "W1K", "W1S"],
    intro:
      "Mayfair homes often hold antiques, art and furniture that has been in a family for years. Our Mayfair removals are planned around careful handling, discreet crews and strict loading rules on some of London's most watched streets.",
    homes:
      "Typical Mayfair moves include period townhouses, lateral apartments behind Park Lane and offices around Berkeley Square and Hanover Square. High value items are listed on an inventory before anything leaves the property.",
    access: [
      "Many Mayfair streets have tight loading restrictions. We time arrival for the permitted window and keep the van moving if waiting is not allowed.",
      "Paintings, mirrors and antique furniture can be wrapped in acid free tissue and crated if needed.",
      "Several buildings require a method statement and certificate of insurance. We supply them ahead of the move.",
      "We include the Congestion Charge in the quote for any weekday Mayfair move.",
    ],
    council: WESTMINSTER,
    nearby: ["marylebone", "westminster", "knightsbridge", "covent-garden"],
  },
  {
    slug: "marylebone",
    name: "Marylebone",
    region: "central-london",
    borough: "City of Westminster",
    postcodes: ["W1U", "W1G", "W1H", "NW1"],
    intro:
      "Marylebone is a village in the middle of London, with mansion flats, quiet mews houses and the medical clinics of Harley Street. Our Marylebone removals deal with narrow mews, porter run blocks and clinics that cannot afford downtime.",
    homes:
      "We move flats in red brick mansion blocks off Marylebone High Street, mews houses with small doorways, and consulting rooms and clinic equipment around Harley Street and Wimpole Street.",
    access: [
      "Mews entrances are often too tight for a large van. We use a smaller vehicle to shuttle items to a lorry on the main road when needed.",
      "Mansion blocks usually have a porter who books the lift. We contact them a few days before the move.",
      "Clinic and practice moves can be planned for evenings or weekends so appointments are not affected.",
      "Some Marylebone roads are inside the Congestion Charge zone. We include the charge in your quote.",
    ],
    council: WESTMINSTER,
    nearby: ["mayfair", "westminster", "camden", "holborn"],
  },
  {
    slug: "covent-garden",
    name: "Covent Garden",
    region: "central-london",
    borough: "Camden and Westminster",
    postcodes: ["WC2E", "WC2H", "WC2N", "WC2B"],
    intro:
      "Covent Garden is home to the Boxhubb London office on Shelton Street, so we know its pedestrian streets and timed loading windows well. Moving here takes careful timing, as many streets close to vehicles for most of the day.",
    homes:
      "Moves in Covent Garden are mostly flats above shops and restaurants, small studios and shared offices. Stairs are often narrow and there may be no lift at all.",
    access: [
      "Several streets around the piazza are pedestrian zones with early morning loading only. We plan arrival before the restrictions start.",
      "Where the van cannot reach the door, we use trolleys and extra crew to carry items to the nearest legal loading point.",
      "Flats above shops often share an entrance with the business below. We agree a time with them so trade is not blocked.",
      "The area sits inside the Congestion Charge zone, which we include in your quote.",
    ],
    council: WESTMINSTER,
    nearby: ["holborn", "westminster", "city-of-london", "marylebone"],
  },
  {
    slug: "holborn",
    name: "Holborn",
    region: "central-london",
    borough: "Camden",
    postcodes: ["WC1V", "WC2A", "WC1R", "EC1N"],
    intro:
      "Holborn sits between the West End and the City, with law chambers, offices, student halls and a growing number of flats. Our Holborn removals cover everything from a single student room to a full chambers relocation.",
    homes:
      "We regularly move barristers' chambers and legal files around Lincoln's Inn and Gray's Inn, students in and out of halls near the universities, and young professionals in new build flats.",
    access: [
      "Legal and office moves often need confidential handling. Files can be moved in sealed, numbered crates.",
      "Student halls usually allocate move in and move out slots. We book our arrival to match your slot.",
      "Many streets are inside a controlled parking zone. We suspend a bay with Camden Council when needed.",
      "Inns of Court have their own access rules and gate times, which we confirm before the day.",
    ],
    council: CAMDEN,
    nearby: ["covent-garden", "city-of-london", "camden", "islington"],
  },
  {
    slug: "city-of-london",
    name: "City of London",
    region: "central-london",
    borough: "City of London",
    postcodes: ["EC1", "EC2", "EC3", "EC4"],
    intro:
      "The Square Mile is mainly offices, so most City of London moves are business relocations planned outside working hours. We also move residents in the Barbican and the newer apartment blocks around the edges of the City.",
    homes:
      "Typical City jobs include floor by floor office moves, desk and IT relocation, and flat moves in the Barbican and around Aldgate and Farringdon.",
    access: [
      "Most office buildings require a booked loading bay, a goods lift and a method statement. We supply them ahead of time.",
      "Office moves are often done on evenings and weekends so your team can work as normal on Monday.",
      "The Barbican has its own access and lift rules for residents. We follow the estate office's guidance.",
      "The City is inside the Congestion Charge zone, and we include the charge in your quote.",
    ],
    council: c("City of London Corporation", "https://www.cityoflondon.gov.uk/"),
    nearby: ["holborn", "shoreditch", "covent-garden", "canary-wharf"],
  },
  {
    slug: "kensington",
    name: "Kensington",
    region: "central-london",
    borough: "Kensington and Chelsea",
    postcodes: ["W8", "W14", "SW7"],
    intro:
      "Kensington has grand period homes, embassies and quiet residential streets that leave little room for a removal van. Our Kensington crews plan every move around narrow roads, resident parking and high value contents.",
    homes:
      "We move family houses and flats in white stucco terraces, garden squares and mansion blocks around High Street Kensington, Earls Court and South Kensington.",
    access: [
      "Residential streets are often narrow and lined with resident bays. We apply to the Royal Borough for a parking suspension.",
      "Period homes have delicate floors, cornices and banisters. We protect them before carrying anything.",
      "Some streets near embassies have extra security. We share vehicle details in advance if needed.",
      "Antiques and art can be packed in specialist materials and listed on an inventory.",
    ],
    council: RBKC,
    nearby: ["chelsea", "knightsbridge", "notting-hill", "fulham", "hammersmith"],
  },
  {
    slug: "chelsea",
    name: "Chelsea",
    region: "central-london",
    borough: "Kensington and Chelsea",
    postcodes: ["SW3", "SW10"],
    intro:
      "Chelsea moves often involve valuable furniture, fine art and large lateral flats. Our Chelsea removals team brings careful wrapping, a detailed inventory and a crew that is calm under pressure.",
    homes:
      "We move houses on the garden squares off the King's Road, mansion flats on Cheyne Walk and around Sloane Square, and riverside apartments at Chelsea Harbour.",
    access: [
      "Many mansion blocks need a lift booking and building approval. We contact the porter or managing agent for you.",
      "Paintings and mirrors are packed in picture boxes, or crated if they are large or valuable.",
      "Street parking is tightly controlled. A suspension from the Royal Borough is usually the safest option.",
      "The Embankment can be slow at peak times, so we plan early starts for riverside moves.",
    ],
    council: RBKC,
    nearby: ["kensington", "knightsbridge", "fulham", "battersea"],
  },
  {
    slug: "knightsbridge",
    name: "Knightsbridge",
    region: "central-london",
    borough: "Kensington and Chelsea",
    postcodes: ["SW1X", "SW7"],
    intro:
      "Knightsbridge is full of luxury apartments with concierge desks, service lifts and strict building rules. Our Knightsbridge removals work closely with building management so your move is approved and on time.",
    homes:
      "Most of our Knightsbridge work is in serviced and portered apartment buildings, mews houses behind the main roads, and homes with designer furniture and art.",
    access: [
      "Almost every block requires a service lift booking, insurance certificate and set move times. We arrange all three.",
      "Floors and lifts are protected with covers before the first item comes out.",
      "Loading on the main roads is restricted. We use permitted bays or apply for a suspension on side streets.",
      "We can collect, store and redeliver if your new home is not ready on the day.",
    ],
    council: RBKC,
    nearby: ["chelsea", "kensington", "mayfair", "westminster"],
  },
  // North London
  {
    slug: "camden",
    name: "Camden",
    region: "north-london",
    borough: "Camden",
    postcodes: ["NW1", "NW5", "NW3"],
    intro:
      "Camden Town is busy, lively and packed with Victorian conversions, canal side flats and students. Our Camden removals team knows how to load quickly on crowded streets and get a sofa up a tight staircase.",
    homes:
      "We often move flat shares in converted houses, couples in new canal side apartments near Camden Lock, and students heading to or from halls nearby.",
    access: [
      "Camden High Street and the roads around the market are very busy, especially at weekends. We start early to avoid the crowds.",
      "Most residential roads are in a controlled parking zone. We arrange a bay suspension with Camden Council where needed.",
      "Conversions often have narrow stairs. We check large items against the stairwell before the day.",
      "Canal side blocks may have a goods lift with booking rules. We confirm them with the building.",
    ],
    council: CAMDEN,
    nearby: ["kentish-town", "hampstead", "islington", "holborn"],
  },
  {
    slug: "islington",
    name: "Islington",
    region: "north-london",
    borough: "Islington",
    postcodes: ["N1", "N5", "N7", "N19"],
    intro:
      "Islington is known for Georgian terraces, flat conversions and some of London's busiest controlled parking zones. Our Islington removals are planned around tight streets, steep stairs and a council that is strict on parking.",
    homes:
      "We move people in Georgian and Victorian terraces around Angel and Canonbury, conversion flats in Highbury and Holloway, and new apartments near King's Cross.",
    access: [
      "Almost every street in Islington is in a controlled parking zone. A bay suspension from Islington Council keeps the van close and legal.",
      "Upper Street and Holloway Road are red routes in places, so loading is only allowed in marked bays.",
      "Georgian terraces often have steep front steps and narrow hallways. We bring extra crew for heavy pieces.",
      "Many flats are on the top floor with no lift. We plan stair carries into the time and price.",
    ],
    council: c("Islington Council", "https://www.islington.gov.uk/"),
    nearby: ["camden", "highgate", "hackney", "holborn", "kentish-town"],
  },
  {
    slug: "hampstead",
    name: "Hampstead",
    region: "north-london",
    borough: "Camden",
    postcodes: ["NW3", "NW6", "NW11"],
    intro:
      "Hampstead has some of the steepest streets in London, large family homes and more pianos than most areas we serve. Our Hampstead removals bring the right van, the right kit and a crew used to hilly roads.",
    homes:
      "We move large period houses near the Heath, flats in converted villas, and family homes in Belsize Park and West Hampstead.",
    access: [
      "Steep and narrow roads near the village need careful parking. We use wheel chocks and choose the van size to suit the street.",
      "Pianos are moved with piano boards, skids and a trained crew. Grand pianos can be part dismantled when needed.",
      "Many streets are in a controlled parking zone. We apply to Camden Council for a bay suspension.",
      "Large family homes often suit a two day pack and move. We can pack the day before.",
    ],
    council: CAMDEN,
    nearby: ["highgate", "camden", "kentish-town", "finchley"],
  },
  {
    slug: "highgate",
    name: "Highgate",
    region: "north-london",
    borough: "Haringey and Camden",
    postcodes: ["N6", "N19"],
    intro:
      "Highgate's period homes sit on steep, narrow roads that test any removal van. Our Highgate removals are planned around gradients, tight turns and family homes full of books, art and heavy furniture.",
    homes:
      "We move Victorian and Georgian houses near Highgate Village, flats in converted villas, and families moving up the hill from Archway.",
    access: [
      "Some roads near the village are too narrow for a large lorry. We may use two smaller vans instead.",
      "Steep driveways and front steps mean heavy items need extra crew and careful handling.",
      "Parts of Highgate are in Haringey and parts in Camden, so we check which council handles the parking suspension.",
      "Books are packed in small, strong boxes so they stay safe to lift.",
    ],
    council: HARINGEY,
    nearby: ["hampstead", "muswell-hill", "islington", "kentish-town"],
  },
  {
    slug: "muswell-hill",
    name: "Muswell Hill",
    region: "north-london",
    borough: "Haringey",
    postcodes: ["N10"],
    intro:
      "Muswell Hill is full of Edwardian family houses and well kept flat conversions, many on sloping roads off the Broadway. Our Muswell Hill removals help families moving up a size and couples moving into their first home.",
    homes:
      "Typical moves are three and four bedroom Edwardian houses, garden flats in conversions, and downsizers moving from family homes into flats nearby.",
    access: [
      "Roads off the Broadway slope steeply. We park with care and use chocks on the van.",
      "Edwardian houses often have stained glass doors and tiled paths. We protect entrances before we start.",
      "The Broadway is busy on Saturdays, so we try to load early or on a weekday.",
      "Upper floor conversion flats are often reached by narrow stairs. We measure large items before the day.",
    ],
    council: HARINGEY,
    nearby: ["highgate", "finchley", "wood-green", "hampstead"],
  },
  {
    slug: "kentish-town",
    name: "Kentish Town",
    region: "north-london",
    borough: "Camden",
    postcodes: ["NW5"],
    intro:
      "Kentish Town is popular with young professionals in terraced house conversions and couples buying their first flat. Our Kentish Town removals make quick work of shared houses, small flats and top floor walk ups.",
    homes:
      "We often move flat shares out of Victorian terraces, couples into conversion flats near the high street, and families moving towards Tufnell Park and Dartmouth Park.",
    access: [
      "Kentish Town Road is a busy bus route. We load from side streets where possible.",
      "Most residential streets are in a Camden controlled parking zone. A bay suspension keeps the van close to your door.",
      "Small and studio moves often suit a man and van booking, which is usually quicker and cheaper.",
      "Shared houses can mean several people moving on one day. We can split the load by room.",
    ],
    council: CAMDEN,
    nearby: ["camden", "hampstead", "highgate", "islington"],
  },
  {
    slug: "finchley",
    name: "Finchley",
    region: "north-london",
    borough: "Barnet",
    postcodes: ["N2", "N3", "N12"],
    intro:
      "Finchley is quieter and greener than inner North London, with suburban family homes, driveways and wider roads. Our Finchley removals are often whole house moves for growing families.",
    homes:
      "We move semi detached and detached family houses, flats in purpose built blocks along Ballards Lane, and downsizers moving to smaller homes nearby.",
    access: [
      "Many homes have a driveway, which makes loading quicker. If not, side roads usually have room for a van.",
      "Parts of Finchley Central and East Finchley have controlled parking near the stations. We check before the day.",
      "Large family homes may need a bigger lorry or two vans. We decide this at the survey.",
      "Garden furniture, sheds and garages are easy to forget. Mention them and we will plan for them.",
    ],
    council: BARNET,
    nearby: ["barnet", "muswell-hill", "hampstead", "highgate"],
  },
  {
    slug: "barnet",
    name: "Barnet",
    region: "north-london",
    borough: "Barnet",
    postcodes: ["EN4", "EN5", "N20"],
    intro:
      "Barnet sits on the edge of London and Hertfordshire, with larger houses, wide roads and plenty of moves heading out of the city. Our Barnet removals team handles big family homes and moves to St Albans, Potters Bar and beyond.",
    homes:
      "Most Barnet jobs are four and five bedroom houses, bungalows for people downsizing, and families moving out of London for more space.",
    access: [
      "Driveways and wide roads make larger lorries possible, which can mean fewer trips and a quicker move.",
      "High Barnet has a steep high street. We park on side roads where we can.",
      "For moves into Hertfordshire we plan the route around the M25 and A1 at peak times.",
      "If you need a gap between homes, we can store your things and deliver when you are ready.",
    ],
    council: BARNET,
    nearby: ["finchley", "enfield", "muswell-hill"],
  },
  {
    slug: "enfield",
    name: "Enfield",
    region: "north-london",
    borough: "Enfield",
    postcodes: ["EN1", "EN2", "EN3"],
    intro:
      "Enfield has family homes, new build estates and many commuters moving for better links into the city. Our Enfield removals cover everything from first flats to five bedroom houses.",
    homes:
      "We move families in semi detached houses around Enfield Town and Winchmore Hill, people in new build flats near the stations, and commuters moving out to Hertfordshire.",
    access: [
      "New build estates often have narrow access roads and allocated parking. We check where the van can stop.",
      "Older homes usually have driveways or quieter side roads, which helps loading.",
      "The A10 and M25 are busy at peak times. We plan arrival times around them.",
      "We can supply boxes and packing materials ahead of the move day.",
    ],
    council: c("Enfield Council", "https://new.enfield.gov.uk/"),
    nearby: ["barnet", "tottenham", "wood-green"],
  },
  {
    slug: "tottenham",
    name: "Tottenham",
    region: "north-london",
    borough: "Haringey",
    postcodes: ["N15", "N17"],
    intro:
      "Tottenham is changing fast, with new developments near Tottenham Hale and the stadium alongside traditional terraced streets. Our Tottenham removals focus on flat moves, new build handovers and first time buyers.",
    homes:
      "We move people into new build apartments at Tottenham Hale, flats in converted terraces, and families in houses off the High Road.",
    access: [
      "New developments often need a lift and loading bay booking through the building manager.",
      "On match days and event days around the stadium, roads close and parking is restricted. We avoid those dates where we can.",
      "The High Road is a busy bus route. We load from side streets.",
      "Some areas are inside a Haringey controlled parking zone, so we check bay rules before the day.",
    ],
    council: HARINGEY,
    nearby: ["wood-green", "walthamstow", "enfield"],
  },
  {
    slug: "wood-green",
    name: "Wood Green",
    region: "north-london",
    borough: "Haringey",
    postcodes: ["N22"],
    intro:
      "Wood Green has lots of flats above shops along the High Road and quieter residential streets either side. Our Wood Green removals handle busy high street loading and narrow stairs with ease.",
    homes:
      "We move flats above shops on the High Road, terraced houses towards Bounds Green and Alexandra Palace, and people moving into new flats around the shopping centre.",
    access: [
      "Loading on the High Road is limited to set bays and times. We plan the arrival to match.",
      "Flats above shops usually have a separate side entrance and steep stairs. We bring extra crew for heavy items.",
      "Residential streets nearby are in a controlled parking zone. A suspension may be needed for a full day move.",
      "For moves near Alexandra Palace, we check event days when parking is busier.",
    ],
    council: HARINGEY,
    nearby: ["tottenham", "muswell-hill", "highgate", "enfield"],
  },
  // East London
  {
    slug: "hackney",
    name: "Hackney",
    region: "east-london",
    borough: "Hackney",
    postcodes: ["E8", "E9", "E5"],
    intro:
      "Hackney is full of warehouse conversions, flat shares and creatives with studios to move as well as homes. Our Hackney removals cover loft apartments, shared houses and awkward pieces like artwork, records and bikes.",
    homes:
      "We move flat shares in Dalston and Clapton, lofts in converted warehouses near London Fields, and families in Victorian terraces around Victoria Park.",
    access: [
      "Warehouse conversions may have a goods lift with size or weight limits. We check large pieces before the day.",
      "Hackney has busy controlled parking zones. We arrange bay suspensions where needed.",
      "Artwork, canvases and record collections are packed in specialist boxes.",
      "Shared houses often split into several moves. We can drop items at more than one address.",
    ],
    council: HACKNEY,
    nearby: ["shoreditch", "bow", "walthamstow", "islington", "stratford"],
  },
  {
    slug: "shoreditch",
    name: "Shoreditch",
    region: "east-london",
    borough: "Hackney and Tower Hamlets",
    postcodes: ["E1", "E2", "EC2A"],
    intro:
      "Shoreditch mixes loft apartments, studio flats and start up offices on some of East London's busiest streets. Our Shoreditch removals cover both home moves and small office relocations, often out of hours.",
    homes:
      "We move people in and out of loft apartments and new build flats, and help start ups and agencies move studios and offices around Old Street and Spitalfields.",
    access: [
      "Streets are busy day and night. Early starts or evening moves often work best.",
      "Office moves can be done after hours so your team loses no working time.",
      "Some roads fall in the City or the Congestion Charge zone. We check the exact address and include any charges.",
      "Loft buildings may have shared goods lifts. We book them with the building manager.",
    ],
    council: HACKNEY,
    nearby: ["hackney", "city-of-london", "bow", "canary-wharf"],
  },
  {
    slug: "canary-wharf",
    name: "Canary Wharf",
    region: "east-london",
    borough: "Tower Hamlets",
    postcodes: ["E14"],
    intro:
      "Canary Wharf is a world of high rise apartments, managed estates and booked service lifts. Our Canary Wharf removals are planned with building management weeks ahead, so the lift, loading bay and permit are ready on the day.",
    homes:
      "Most moves are flats in high rise towers around South Quay, Wood Wharf and Westferry, plus office moves within the estate.",
    access: [
      "Most towers require a service lift booking, an insurance certificate and a set loading time. We arrange them with the concierge.",
      "Parts of the estate have their own delivery and permit rules. We confirm them with the estate office.",
      "Lifts and corridors are protected before we move anything.",
      "If your lift slot is short, we bring extra crew to load faster.",
    ],
    council: TOWER_HAMLETS,
    nearby: ["bow", "greenwich", "stratford", "shoreditch"],
  },
  {
    slug: "stratford",
    name: "Stratford",
    region: "east-london",
    borough: "Newham",
    postcodes: ["E15", "E20"],
    intro:
      "Stratford has grown around the Olympic Park, with new build towers, student blocks and East Village apartments. Our Stratford removals know how these managed buildings work and what they need before you move in.",
    homes:
      "We move people into new build flats at East Village and around the Olympic Park, students in purpose built halls, and families in terraces towards Forest Gate.",
    access: [
      "New build blocks often need a lift and loading bay booking. We arrange this with the building team.",
      "Event days at the stadium and the arena bring road closures. We avoid them where we can.",
      "Student blocks usually give set move in times. We book our arrival to match.",
      "Parking near the Westfield centre is tightly controlled. We check the nearest legal place to stop.",
    ],
    council: c("Newham Council", "https://www.newham.gov.uk/"),
    nearby: ["bow", "leyton", "hackney", "canary-wharf"],
  },
  {
    slug: "bow",
    name: "Bow",
    region: "east-london",
    borough: "Tower Hamlets",
    postcodes: ["E3"],
    intro:
      "Bow has canal side flats, Victorian terraces around Roman Road and quick links to the City. Our Bow removals team often moves couples and young families looking for a bit more space.",
    homes:
      "We move flats along the Regent's Canal and the Limehouse Cut, terraced houses near Victoria Park, and new build apartments by Bow Church.",
    access: [
      "Canal side blocks can have long walks from the loading point. We bring trolleys and plan extra time.",
      "Roman Road market days make parking harder. We avoid them or start early.",
      "Many streets are in a Tower Hamlets controlled parking zone. A suspension may be needed.",
      "The Bow flyover and A12 are busy at peak times, so we plan the route.",
    ],
    council: TOWER_HAMLETS,
    nearby: ["stratford", "hackney", "canary-wharf", "leyton"],
  },
  {
    slug: "walthamstow",
    name: "Walthamstow",
    region: "east-london",
    borough: "Waltham Forest",
    postcodes: ["E17"],
    intro:
      "Walthamstow is full of Victorian terraces and growing families. Many of our Walthamstow removals are people moving from a flat into their first house, or from a two bed to a three bed nearby.",
    homes:
      "We move families in the Village and around Lloyd Park, couples in flat conversions near the market, and new arrivals from inner East London.",
    access: [
      "Terraced roads are narrow with parking on both sides. We choose a van that fits the street.",
      "Parts of Walthamstow are in a controlled parking zone. We check and suspend a bay if needed.",
      "The market on the High Street affects traffic on trading days, so we plan around it.",
      "Families moving with children often like a two day move, packing one day and moving the next.",
    ],
    council: WALTHAM_FOREST,
    nearby: ["leyton", "tottenham", "hackney", "ilford"],
  },
  {
    slug: "leyton",
    name: "Leyton",
    region: "east-london",
    borough: "Waltham Forest",
    postcodes: ["E10", "E11"],
    intro:
      "Leyton has rows of terraced houses and flat conversions, with good links into Stratford and the City. Our Leyton removals help renters, first time buyers and families moving within East London.",
    homes:
      "We move upper and lower conversion flats, terraced family houses near Leyton Midland Road, and people moving to and from Leytonstone.",
    access: [
      "Leyton High Road is busy, so we load from side streets wherever possible.",
      "Event days at the nearby football ground affect parking. We check fixtures before booking.",
      "Conversion flats often have a shared front door. We protect shared hallways and stairs.",
      "Controlled parking applies near the stations. We arrange a suspension if the van cannot park legally.",
    ],
    council: WALTHAM_FOREST,
    nearby: ["walthamstow", "stratford", "bow", "ilford"],
  },
  {
    slug: "ilford",
    name: "Ilford",
    region: "east-london",
    borough: "Redbridge",
    postcodes: ["IG1", "IG2", "IG3"],
    intro:
      "Ilford has family homes, new build flats near the Elizabeth line and good links out to Essex. Our Ilford removals cover first flats, growing families and moves out to the suburbs.",
    homes:
      "We move people into new build apartments near Ilford station, families in semi detached houses in Gants Hill and Seven Kings, and downsizers moving to smaller homes.",
    access: [
      "New build blocks near the town centre usually need a loading bay booking.",
      "Suburban streets often have driveways, which speeds up loading.",
      "For moves into Essex we plan routes around the A12 and A406 at busy times.",
      "We can collect, store and redeliver if your completion dates do not line up.",
    ],
    council: c("Redbridge Council", "https://www.redbridge.gov.uk/"),
    nearby: ["romford", "leyton", "walthamstow", "stratford"],
  },
  {
    slug: "romford",
    name: "Romford",
    region: "east-london",
    borough: "Havering",
    postcodes: ["RM1", "RM2", "RM3", "RM7"],
    intro:
      "Romford is on the edge of London, with suburban houses and plenty of moves into Essex. Our Romford removals cover full house moves, bungalows and long journeys out of the capital.",
    homes:
      "Most Romford jobs are three and four bedroom houses, bungalows for people downsizing, and families moving to Brentwood, Chelmsford or the coast.",
    access: [
      "Wider roads and driveways mean we can often use a larger lorry and finish in one trip.",
      "The town centre has a ring road and market days, so we load away from the busiest streets.",
      "Moves into Essex are planned around the A12 and M25 at peak times.",
      "Garages and lofts are common here. Let us know about them so we bring the right crew size.",
    ],
    council: c("Havering Council", "https://www.havering.gov.uk/"),
    nearby: ["ilford"],
  },
  // South London
  {
    slug: "greenwich",
    name: "Greenwich",
    region: "south-london",
    borough: "Royal Borough of Greenwich",
    postcodes: ["SE10", "SE3"],
    intro:
      "Greenwich has historic homes near the park, riverside apartments and new towers on the Greenwich Peninsula. Our Greenwich removals handle listed buildings and managed blocks with equal care.",
    homes:
      "We move Georgian and Victorian houses around the park and Blackheath, riverside flats along the Thames, and new build apartments on the Peninsula.",
    access: [
      "Streets around the town centre are busy with visitors. We start early or move on weekdays where we can.",
      "Peninsula towers need a lift and loading bay booking through the concierge.",
      "Listed and period homes get extra floor and door frame protection.",
      "Event days at the O2 bring traffic and parking limits. We check the calendar before booking.",
    ],
    council: c("Royal Borough of Greenwich", "https://www.royalgreenwich.gov.uk/"),
    nearby: ["lewisham", "canary-wharf", "dulwich", "bromley"],
  },
  {
    slug: "clapham",
    name: "Clapham",
    region: "south-london",
    borough: "Lambeth and Wandsworth",
    postcodes: ["SW4", "SW11"],
    intro:
      "Clapham is home to thousands of flat shares, young professionals and busy controlled parking zones. Our Clapham removals are quick, tidy and planned around streets where finding a space is half the battle.",
    homes:
      "We move flat shares in Victorian conversions, couples between Clapham North and Clapham Common, and families moving towards Wandsworth and Balham.",
    access: [
      "Clapham's controlled parking zones are busy all day. A bay suspension from Lambeth or Wandsworth Council keeps the van at your door.",
      "Clapham High Street is a red route in places, so we load from side roads.",
      "Top floor conversion flats with no lift are common. We plan stair carries into the time and price.",
      "Small moves and room shares often suit a man and van booking.",
    ],
    council: LAMBETH,
    nearby: ["battersea", "brixton", "balham", "wandsworth", "streatham"],
  },
  {
    slug: "battersea",
    name: "Battersea",
    region: "south-london",
    borough: "Wandsworth",
    postcodes: ["SW11", "SW8"],
    intro:
      "Battersea has classic mansion flats along the park and some of London's newest towers at Nine Elms and Battersea Power Station. Our Battersea removals manage both old and new buildings, from porter run blocks to concierge desks.",
    homes:
      "We move mansion flats on Prince of Wales Drive, family homes in the Between the Commons area, and new apartments at Nine Elms and the Power Station.",
    access: [
      "New towers need a lift and loading bay booking with the concierge, often several days ahead.",
      "Mansion blocks have narrow lifts. Large furniture may need to go by the stairs, so we plan the crew size.",
      "Wandsworth Council handles parking suspensions for most of Battersea.",
      "The roads near the park get busy on event days. We check before booking.",
    ],
    council: WANDSWORTH,
    nearby: ["clapham", "wandsworth", "chelsea", "putney"],
  },
  {
    slug: "brixton",
    name: "Brixton",
    region: "south-london",
    borough: "Lambeth",
    postcodes: ["SW2", "SW9"],
    intro:
      "Brixton is mainly flat conversions and renters, with a busy town centre and streets full of controlled parking. Our Brixton removals keep tenancy moves simple, quick and on budget.",
    homes:
      "We move tenants in conversion flats around Brixton Hill and Herne Hill, flat shares near the town centre, and families heading out to Streatham and beyond.",
    access: [
      "Brixton Road and Brixton Hill are red routes. We load from side streets or marked bays.",
      "Most residential roads are in a Lambeth controlled parking zone. A suspension helps on a full day move.",
      "End of tenancy moves often have a tight deadline. We can start early so you hand the keys back on time.",
      "Market and event days make the town centre very busy, so we plan around them.",
    ],
    council: LAMBETH,
    nearby: ["clapham", "streatham", "dulwich", "balham"],
  },
  {
    slug: "wandsworth",
    name: "Wandsworth",
    region: "south-london",
    borough: "Wandsworth",
    postcodes: ["SW18"],
    intro:
      "Wandsworth is known for family homes between Wandsworth Common and Clapham Common. Our Wandsworth removals often move families into larger houses, with packing, storage and dismantling all in one plan.",
    homes:
      "We move Victorian family houses in the Toast Rack and Between the Commons, riverside flats near the town centre, and couples moving into their first home.",
    access: [
      "Many family homes have a narrow front path and steps. We protect the entrance and bring extra crew for heavy items.",
      "Wandsworth Council handles bay suspensions, which we can arrange for you.",
      "The Wandsworth one way system can slow vans at peak times. We plan arrival around it.",
      "Family moves often need storage for a few days or weeks. We can collect and redeliver.",
    ],
    council: WANDSWORTH,
    nearby: ["clapham", "battersea", "putney", "balham", "wimbledon"],
  },
  {
    slug: "balham",
    name: "Balham",
    region: "south-london",
    borough: "Wandsworth",
    postcodes: ["SW12", "SW17"],
    intro:
      "Balham has Edwardian houses, conversion flats and a steady stream of people moving within South West London. Our Balham removals handle flat moves, family homes and everything in between.",
    homes:
      "We move flats in Edwardian conversions, families in the Heaver Estate and around Tooting Bec Common, and renters heading to Clapham or Tooting.",
    access: [
      "Balham High Road is busy, so we load from side roads.",
      "Most streets have controlled parking. A suspension from Wandsworth Council is useful for full house moves.",
      "Edwardian conversions can have tight turns on the stairs. We measure large items before the day.",
      "For small moves, a man and van booking is often the most cost effective option.",
    ],
    council: WANDSWORTH,
    nearby: ["clapham", "streatham", "wandsworth", "wimbledon"],
  },
  {
    slug: "putney",
    name: "Putney",
    region: "south-london",
    borough: "Wandsworth",
    postcodes: ["SW15"],
    intro:
      "Putney has riverside flats, family homes and good schools, which makes it popular with families staying put in South West London. Our Putney removals plan around the bridge, the high street and the river.",
    homes:
      "We move riverside apartments along the Embankment, Victorian family houses off the Upper Richmond Road, and families moving up towards Putney Heath.",
    access: [
      "Putney High Street and the bridge are busy at peak times. We plan routes and timings to avoid delays.",
      "Riverside blocks often need a lift booking and building approval.",
      "Parking is controlled on most residential roads. We apply to Wandsworth Council for a suspension when needed.",
      "Boat race and river event days can close roads near the Embankment. We check before booking.",
    ],
    council: WANDSWORTH,
    nearby: ["wandsworth", "fulham", "wimbledon", "battersea", "richmond"],
  },
  {
    slug: "wimbledon",
    name: "Wimbledon",
    region: "south-london",
    borough: "Merton",
    postcodes: ["SW19", "SW20"],
    intro:
      "Wimbledon has large family homes, flats near the town centre and many moves heading out to Surrey. Our Wimbledon removals cover big house moves, packing and storage, and longer journeys out of London.",
    homes:
      "We move family houses in Wimbledon Village and Wimbledon Park, flats near the station, and families moving to Kingston, Epsom or further into Surrey.",
    access: [
      "During the tennis championships in late June and early July, roads close and parking is restricted. We avoid those dates if we can.",
      "Village roads are narrow in places. We choose the van size to suit the street.",
      "Large homes often need two vans or a bigger lorry, which we decide at the survey.",
      "Moves into Surrey are planned around the A3 at peak times.",
    ],
    council: c("Merton Council", "https://www.merton.gov.uk/"),
    nearby: ["putney", "wandsworth", "balham", "streatham", "kingston"],
  },
  {
    slug: "streatham",
    name: "Streatham",
    region: "south-london",
    borough: "Lambeth",
    postcodes: ["SW16"],
    intro:
      "Streatham has 1930s mansion blocks, big Victorian family houses and one of the longest high streets in London. Our Streatham removals plan around the high street traffic and the narrow lifts in older blocks.",
    homes:
      "We move flats in mansion blocks along Streatham High Road, family houses near Streatham Common, and first time buyers from Brixton and Clapham.",
    access: [
      "Streatham High Road is a red route. We load from side streets or marked bays.",
      "Older mansion blocks have small lifts. Large pieces may need the stairs, which we plan for.",
      "Side streets are wider than in inner London, so parking is often easier.",
      "We can arrange a suspension with Lambeth Council if the street is in a controlled zone.",
    ],
    council: LAMBETH,
    nearby: ["brixton", "balham", "clapham", "croydon", "dulwich"],
  },
  {
    slug: "dulwich",
    name: "Dulwich",
    region: "south-london",
    borough: "Southwark",
    postcodes: ["SE21", "SE22"],
    intro:
      "Dulwich is leafy and family focused, with period homes and some of London's best known schools. Our Dulwich removals are often whole family moves, planned around school terms and term time routines.",
    homes:
      "We move period family houses in Dulwich Village and East Dulwich, flats in converted villas, and families moving across from Peckham and Herne Hill.",
    access: [
      "Village roads are quiet but narrow in places. We plan parking before the day.",
      "Family moves are often booked for school holidays. Ask early for the busiest weeks.",
      "Period homes get extra protection for floors, stairs and door frames.",
      "Southwark Council handles parking suspensions in controlled zones near East Dulwich.",
    ],
    council: c("Southwark Council", "https://www.southwark.gov.uk/"),
    nearby: ["brixton", "lewisham", "streatham", "greenwich"],
  },
  {
    slug: "lewisham",
    name: "Lewisham",
    region: "south-london",
    borough: "Lewisham",
    postcodes: ["SE13", "SE4", "SE6"],
    intro:
      "Lewisham has new build flats near the station and long terraced streets in Ladywell, Hither Green and Catford. Our Lewisham removals help renters, first time buyers and families moving within South East London.",
    homes:
      "We move people into new build apartments in Lewisham Gateway, families in Victorian terraces, and flat shares in Brockley and Ladywell.",
    access: [
      "New build towers need a lift and loading bay booking. We arrange this with the building.",
      "The town centre has a complex road layout. We plan the route and the loading point before the day.",
      "Some streets are in a controlled parking zone near the stations.",
      "Terraced streets are narrow, so we choose a van that fits the road.",
    ],
    council: c("Lewisham Council", "https://lewisham.gov.uk/"),
    nearby: ["greenwich", "dulwich", "bromley"],
  },
  {
    slug: "croydon",
    name: "Croydon",
    region: "south-london",
    borough: "Croydon",
    postcodes: ["CR0", "CR2", "CR7"],
    intro:
      "Croydon has high rise apartments in the town centre, offices, and family homes in the suburbs around it. Our Croydon removals cover flats, houses and business moves, with easy routes out to Surrey and Sussex.",
    homes:
      "We move people into tower apartments near East Croydon station, families in South Croydon and Addiscombe, and businesses moving offices in the town centre.",
    access: [
      "Town centre towers need a lift and loading bay booking. We liaise with the concierge.",
      "Trams run through the centre, so we load away from the tram routes.",
      "Suburban roads often have driveways, which makes loading quicker.",
      "For moves to the coast, we plan the route around the A23 and M23.",
    ],
    council: c("Croydon Council", "https://www.croydon.gov.uk/"),
    nearby: ["streatham", "bromley"],
  },
  {
    slug: "bromley",
    name: "Bromley",
    region: "south-london",
    borough: "Bromley",
    postcodes: ["BR1", "BR2"],
    intro:
      "Bromley is suburban and spacious, with family houses and plenty of moves into Kent. Our Bromley removals team often runs full house moves with packing and storage, and longer journeys out of London.",
    homes:
      "We move three to five bedroom family houses, bungalows for people downsizing, and families moving to Sevenoaks, Tunbridge Wells and the Kent coast.",
    access: [
      "Driveways and wider roads usually allow a larger lorry, which can mean one trip instead of two.",
      "The town centre is busy on weekends. We load away from the high street.",
      "Moves into Kent are planned around the A21 and M25.",
      "Lofts, garages and garden sheds are common. Tell us about them so we bring enough crew.",
    ],
    council: c("Bromley Council", "https://www.bromley.gov.uk/"),
    nearby: ["lewisham", "croydon", "greenwich"],
  },
  // West London
  {
    slug: "fulham",
    name: "Fulham",
    region: "west-london",
    borough: "Hammersmith and Fulham",
    postcodes: ["SW6"],
    intro:
      "Fulham is a mix of terraced family houses and flat conversions, with busy controlled parking on almost every street. Our Fulham removals are planned around tight roads, resident bays and families moving up a size.",
    homes:
      "We move terraced family houses in Parsons Green and Peterborough Estate, conversion flats near Fulham Broadway, and couples moving to bigger homes nearby.",
    access: [
      "Almost every street has resident parking. A bay suspension from Hammersmith and Fulham Council keeps the van close.",
      "Match days at the local football grounds bring road closures. We avoid them where we can.",
      "Terraced houses often have narrow hallways. We dismantle large furniture to protect walls.",
      "Fulham Palace Road and the King's Road are busy at peak times. We plan arrival around them.",
    ],
    council: LBHF,
    nearby: ["hammersmith", "chelsea", "putney", "shepherds-bush", "kensington"],
  },
  {
    slug: "hammersmith",
    name: "Hammersmith",
    region: "west-london",
    borough: "Hammersmith and Fulham",
    postcodes: ["W6"],
    intro:
      "Hammersmith has riverside homes, mansion blocks and a large office district around the Broadway. Our Hammersmith removals cover home moves along the river and office moves for corporate teams.",
    homes:
      "We move riverside houses and flats near the Lower Mall, mansion block flats around Brook Green, and businesses moving offices near the Broadway.",
    access: [
      "The Hammersmith gyratory is busy at all times. We plan routes in and out carefully.",
      "Office buildings need loading bay and goods lift bookings. We supply method statements and insurance details.",
      "Residential streets have controlled parking. We arrange suspensions with the council.",
      "Office moves can be done in the evening or at the weekend to avoid downtime.",
    ],
    council: LBHF,
    nearby: ["fulham", "chiswick", "shepherds-bush", "kensington"],
  },
  {
    slug: "chiswick",
    name: "Chiswick",
    region: "west-london",
    borough: "Hounslow",
    postcodes: ["W4"],
    intro:
      "Chiswick has family homes on quiet roads, riverside flats near Strand on the Green and a busy high road full of cafes. Our Chiswick removals are often family moves with packing, dismantling and careful handling.",
    homes:
      "We move Victorian and Edwardian family houses in Grove Park and Bedford Park, riverside apartments, and families moving out towards Ealing and Richmond.",
    access: [
      "Chiswick High Road is busy, so we load from side roads.",
      "Some streets have controlled parking. Hounslow Council handles suspensions for most of Chiswick.",
      "Bedford Park has many period features. We protect floors, stairs and doors as standard.",
      "The A4 and the Chiswick roundabout are busy at peak times. We plan arrival times around them.",
    ],
    council: HOUNSLOW,
    nearby: ["hammersmith", "ealing", "acton", "richmond"],
  },
  {
    slug: "notting-hill",
    name: "Notting Hill",
    region: "west-london",
    borough: "Kensington and Chelsea",
    postcodes: ["W11", "W2"],
    intro:
      "Notting Hill is known for stucco townhouses, garden squares and pretty mews homes with narrow entrances. Our Notting Hill removals are planned around cobbled mews, resident parking and high value contents.",
    homes:
      "We move townhouses and garden flats around Ladbroke Grove and Westbourne Grove, mews houses with small doorways, and families moving to Holland Park and Kensington.",
    access: [
      "Mews entrances are often narrow. We may use a smaller van and shuttle to a larger one.",
      "Portobello Road market days and the August bank holiday carnival bring closures. We avoid those dates.",
      "Resident parking is tightly controlled. A suspension from the Royal Borough is usually needed.",
      "Art and antiques can be wrapped and crated by our team.",
    ],
    council: RBKC,
    nearby: ["kensington", "shepherds-bush", "marylebone", "hammersmith"],
  },
  {
    slug: "shepherds-bush",
    name: "Shepherd's Bush",
    region: "west-london",
    borough: "Hammersmith and Fulham",
    postcodes: ["W12", "W14"],
    intro:
      "Shepherd's Bush has lots of flats, students and offices around White City. Our Shepherd's Bush removals handle flat shares, student moves and office relocations near the Westfield centre and the White City campus.",
    homes:
      "We move flat shares in conversions off the Uxbridge Road, students near the White City campus, and teams moving into offices at White City Place.",
    access: [
      "The Green and the Uxbridge Road are busy bus routes. We load from side streets.",
      "Office buildings at White City need booked loading slots. We arrange them with building management.",
      "Most residential streets have controlled parking. A council suspension helps on full day moves.",
      "Student and small moves often suit a man and van booking.",
    ],
    council: LBHF,
    nearby: ["hammersmith", "notting-hill", "acton", "fulham"],
  },
  {
    slug: "acton",
    name: "Acton",
    region: "west-london",
    borough: "Ealing",
    postcodes: ["W3"],
    intro:
      "Acton has flat conversions, new developments and great Elizabeth line links. Our Acton removals help first time buyers, renters and families moving within West London.",
    homes:
      "We move flats in Victorian conversions, new build apartments around Acton Main Line and South Acton, and families in houses towards Ealing Common.",
    access: [
      "New build blocks usually need a loading bay and lift booking.",
      "Acton High Street is busy. We load from side roads.",
      "Some areas have controlled parking near the stations. Ealing Council handles suspensions.",
      "The A40 and North Circular are close by, which makes longer moves easier to plan.",
    ],
    council: EALING,
    nearby: ["ealing", "chiswick", "shepherds-bush", "hammersmith"],
  },
  {
    slug: "ealing",
    name: "Ealing",
    region: "west-london",
    borough: "Ealing",
    postcodes: ["W5", "W13"],
    intro:
      "Ealing is popular with families and commuters, with large homes and fast links on the Elizabeth line. Our Ealing removals often move families into bigger houses and commuters out to the Thames Valley.",
    homes:
      "We move family houses around Ealing Broadway and Pitshanger, flats in purpose built blocks, and commuters moving to Reading and beyond.",
    access: [
      "Ealing Broadway is busy, so we load from side roads.",
      "Many family homes have driveways, which speeds up loading.",
      "Some streets are in controlled parking zones. Ealing Council handles bay suspensions.",
      "For moves along the M4 corridor, we plan the route around peak traffic.",
    ],
    council: EALING,
    nearby: ["acton", "chiswick", "hounslow", "harrow"],
  },
  {
    slug: "richmond",
    name: "Richmond",
    region: "west-london",
    borough: "Richmond upon Thames",
    postcodes: ["TW9", "TW10"],
    intro:
      "Richmond has period homes, riverside houses and high value contents. Our Richmond removals bring careful packing, detailed inventories and crews who respect a listed building.",
    homes:
      "We move Georgian and Victorian houses around Richmond Hill and the Green, riverside flats, and families moving to Twickenham, Kingston or Surrey.",
    access: [
      "Richmond Hill and the town centre have narrow roads and limited parking. We plan the loading point in advance.",
      "Listed and period homes get extra protection as standard.",
      "Art, antiques and pianos can be packed and moved by trained handlers.",
      "Richmond Council handles bay suspensions where the street is controlled.",
    ],
    council: c("Richmond Council", "https://www.richmond.gov.uk/"),
    nearby: ["kingston", "chiswick", "putney", "hounslow"],
  },
  {
    slug: "kingston",
    name: "Kingston",
    region: "west-london",
    borough: "Kingston upon Thames",
    postcodes: ["KT1", "KT2"],
    intro:
      "Kingston has a large student population and plenty of family homes in the streets around it. Our Kingston removals cover student moves, flat moves in the town centre and family homes heading into Surrey.",
    homes:
      "We move students in and out of halls and house shares, flats near the river and the town centre, and families in Norbiton and Surbiton.",
    access: [
      "The town centre has a one way system and pedestrian areas. We check the best loading point first.",
      "Student moves peak in June and September. Book early for those dates.",
      "Suburban roads often allow easier parking than inner London.",
      "For moves into Surrey we plan the route around the A3 and A308.",
    ],
    council: c("Kingston Council", "https://www.kingston.gov.uk/"),
    nearby: ["richmond", "wimbledon", "putney"],
  },
  {
    slug: "hounslow",
    name: "Hounslow",
    region: "west-london",
    borough: "Hounslow",
    postcodes: ["TW3", "TW4", "TW5"],
    intro:
      "Hounslow has family homes close to Heathrow and many people moving for airport and Thames Valley jobs. Our Hounslow removals cover house moves, flat moves and storage for people moving abroad.",
    homes:
      "We move semi detached family houses, flats near Hounslow Central and the High Street, and households heading overseas who need storage.",
    access: [
      "Heathrow traffic affects the A4, A30 and M4. We plan arrival times to avoid delays.",
      "Many homes have driveways, which helps loading.",
      "The town centre has controlled parking. Hounslow Council handles suspensions.",
      "If you are moving abroad, we can store your things and deliver them anywhere in the UK when you return.",
    ],
    council: HOUNSLOW,
    nearby: ["chiswick", "ealing", "richmond"],
  },
  {
    slug: "wembley",
    name: "Wembley",
    region: "west-london",
    borough: "Brent",
    postcodes: ["HA0", "HA9"],
    intro:
      "Wembley has grown quickly around the stadium, with new build apartments and large managed developments. Our Wembley removals plan every move around building rules and the event calendar.",
    homes:
      "We move people into new build apartments at Wembley Park, families in semi detached houses towards Sudbury, and renters moving within Brent.",
    access: [
      "Event days at the stadium and arena bring road closures and parking limits. We always check the calendar first.",
      "New build blocks need a lift and loading bay booking through building management.",
      "Brent Council handles parking suspensions on controlled streets.",
      "The North Circular is close by, which makes longer moves easier.",
    ],
    council: c("Brent Council", "https://www.brent.gov.uk/"),
    nearby: ["harrow", "ealing", "acton"],
  },
  {
    slug: "harrow",
    name: "Harrow",
    region: "west-london",
    borough: "Harrow",
    postcodes: ["HA1", "HA2", "HA3"],
    intro:
      "Harrow is suburban, with family homes, quiet roads and driveways. Our Harrow removals team handles full house moves, downsizing moves and journeys out to Hertfordshire and Buckinghamshire.",
    homes:
      "We move three and four bedroom family houses, bungalows for people downsizing, and families moving within Harrow or further out of London.",
    access: [
      "Driveways and wider roads make loading easier and often allow a larger lorry.",
      "Harrow on the Hill has steep, narrow roads near the school. We plan parking carefully.",
      "The town centre has controlled parking near the station.",
      "For moves out of London, we plan the route around the M1, M25 and A40.",
    ],
    council: c("Harrow Council", "https://www.harrow.gov.uk/"),
    nearby: ["wembley", "ealing"],
  },
];

export const areaBySlug = new Map(areas.map((a) => [a.slug, a]));
export const regionBySlug = new Map(regions.map((r) => [r.slug, r]));
export const areasIn = (region: RegionKey) => areas.filter((a) => a.region === region);
