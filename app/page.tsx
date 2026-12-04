import Image from "next/image";
import Link from "next/link";
import { CtaBand, FaqSection, Steps } from "@/components/blocks";
import { Ctas, Icon, JsonLd } from "@/components/ui";
import { areaBySlug } from "@/content/areas";
import { luggageBySlug } from "@/content/luggage";
import { faqs, findPage } from "@/lib/content";
import { images } from "@/lib/images";
import { metaFor } from "@/lib/meta";
import { webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = metaFor("/");

const HOME_FAQ_IDS = [182, 183, 184, 186, 188, 191, 1, 9];
const SWAP = ["luggage storage", "bag collection", "airport transfers", "left luggage"];
const TOWNS = ["westminster", "kensington", "chelsea", "camden", "islington", "hackney", "shoreditch", "canary-wharf", "greenwich", "stratford", "clapham", "battersea", "wandsworth", "wimbledon", "richmond", "fulham", "hammersmith", "ealing", "hampstead", "croydon"];

const need = [
  { href: "/luggage-storage-london", icon: "bag", title: "Luggage storage", note: "Hours, days or months" },
  { href: "/airport-luggage-storage-london", icon: "plane", title: "Airport luggage", note: "All five London airports" },
  { href: "/hotel-and-airbnb-luggage-storage-london", icon: "building", title: "Hotel and Airbnb", note: "Check out, we collect" },
  { href: "/house-removals-london", icon: "home", title: "Removals", note: "Homes and offices too" },
];

const svc = [
  {
    eyebrow: "Luggage storage",
    img: "suitcases" as const,
    href: "/luggage-storage-london",
    title: "Your bags collected, stored and returned",
    text: "Suitcases, backpacks and boxes picked up from your hotel, home or office, kept sealed and safe, and brought back when you need them.",
    links: ["/luggage-storage-london", "/left-luggage-london", "/long-term-luggage-storage-london", "/special-item-storage-london"],
  },
  {
    eyebrow: "Airports and travel",
    img: "van" as const,
    href: "/airport-luggage-storage-london",
    title: "Luggage to and from every London airport",
    text: "We meet you at Heathrow, Gatwick, Stansted, Luton or London City, or deliver your stored bags in time for your flight.",
    links: ["/airport-luggage-storage-london", "/heathrow-luggage-storage", "/gatwick-luggage-storage", "/luggage-collection-and-delivery-london"],
  },
  {
    eyebrow: "Hotels, hosts and business",
    img: "handshake" as const,
    href: "/hotel-and-airbnb-luggage-storage-london",
    title: "Luggage storage for guests and businesses",
    text: "An easy answer for hotel and Airbnb guests with time to kill, plus parcel and stock storage for London businesses.",
    links: ["/hotel-and-airbnb-luggage-storage-london", "/parcel-storage-london", "/business-storage-london", "/storage-by-the-box"],
  },
  {
    eyebrow: "Removals and storage",
    img: "sofa" as const,
    href: "/house-removals-london",
    title: "Moving home or office? We do that too",
    text: "The same careful team moves flats, houses and offices across London and the UK, with packing and storage if you need it.",
    links: ["/house-removals-london", "/office-removals-london", "/man-and-van-london", "/storage-london"],
  },
];

const who = [
  { img: "suitcases" as const, title: "Travellers and visitors", text: "Explore London without your bags.", href: "/left-luggage-london" },
  { img: "handshake" as const, title: "Hotels and Airbnb hosts", text: "Luggage storage for your guests.", href: "/hotel-and-airbnb-luggage-storage-london" },
  { img: "family" as const, title: "Students", text: "Storage between terms and halls.", href: "/sectors/students-and-universities" },
  { img: "sofa" as const, title: "Movers and renters", text: "Removals, packing and storage.", href: "/house-removals-london" },
];

const compare: [string, string][] = [
  ["Collected from your door", "You carry bags across London"],
  ["Delivered to your hotel, home or airport", "You go back to collect them"],
  ["No opening hours to work around", "Closes at a set time"],
  ["Bags sealed, labelled and logged", "Varies by location"],
  ["Hours, days, weeks or months", "Often short stays only"],
  ["Real people on phone and WhatsApp", "An app or a shop counter"],
];

const AIRPORTS: [string, string][] = [
  ["/heathrow-luggage-storage", "Heathrow"],
  ["/gatwick-luggage-storage", "Gatwick"],
  ["/stansted-luggage-storage", "Stansted"],
  ["/luton-airport-luggage-storage", "Luton"],
  ["/london-city-airport-luggage-storage", "London City"],
];

const label = (href: string) => luggageBySlug.get(href)?.name ?? findPage(href)?.h1.replace(/ \| .*/, "").replace(/ in London$/i, "") ?? href;

export default function Home() {
  const homeFaqs = HOME_FAQ_IDS.map((id) => faqs.find((f) => f.id === id)).filter((f): f is NonNullable<typeof f> => Boolean(f));
  const towns = TOWNS.map((s) => areaBySlug.get(s)).filter((a): a is NonNullable<typeof a> => Boolean(a));
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Luggage Storage London | Boxhubb London", description: site.description, path: "/" })} />

      <section className="hero">
        <div className="wrap">
          <div className="hero-g">
            <div className="hero-l">
              <span className="chip">
                <span className="dot" />
                Average response time: 15 mins
              </span>
              <h1>
                London{" "}
                <span className="swap" id="swap" data-words={SWAP.join("|")}>
                  {SWAP[0]}
                </span>
                <br />
                collected from your door.
              </h1>
              <p className="lead">
                Check out, explore, then fly. We collect your suitcases from your hotel, home or office anywhere in London, store them safely and deliver them wherever you need them next, including all five London airports. <mark>One clear price before you book.</mark>
              </p>
              <Ctas quoteHref="/get-a-quote?s=luggage" quoteLabel="Book luggage storage" />
              <div className="row">
                <span className="chip">
                  <Icon name="shield" />
                  Sealed and logged bags
                </span>
                <span className="chip">
                  <Icon name="plane" />
                  All London airports
                </span>
                <span className="chip">
                  <Icon name="check" />
                  Free, no obligation quotes
                </span>
              </div>
            </div>
            <div className="hero-img">
              <Image src={images.suitcases.src} alt={images.suitcases.alt} width={1200} height={900} priority sizes="(max-width: 980px) 100vw, 600px" />
              <div className="float f1">
                <span className="ic">
                  <Icon name="bolt" />
                </span>
                <span>
                  <b>Replies in ~15 mins</b>
                  <small>Call, WhatsApp or quote form</small>
                </span>
              </div>
              <div className="float f2">
                <span className="ic">
                  <Icon name="bag" />
                </span>
                <span>
                  <b>Hours to months</b>
                  <small>Store as long as you need</small>
                </span>
              </div>
            </div>
          </div>
          <div className="need">
            <span className="need-t">What do you need?</span>
            {need.map((n) => (
              <Link key={n.href} href={n.href}>
                <span className="ic">
                  <Icon name={n.icon} />
                </span>
                <span>
                  <b>{n.title}</b>
                  <small>{n.note}</small>
                </span>
                <Icon name="arr" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mq" aria-label="Areas where we collect luggage">
        <div className="mq-t">
          {[...towns, ...towns].map((a, i) => (
            <Link key={`${a.slug}-${i}`} href={`/areas/${a.slug}`} tabIndex={i >= towns.length ? -1 : undefined} aria-hidden={i >= towns.length ? true : undefined}>
              {a.name}
            </Link>
          ))}
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="grid g4">
            {[
              ["bolt", "15 minute response", "Our average reply time to calls, WhatsApp messages and quote requests."],
              ["bag", "We come to you", "Collection and delivery from any London address, so you never carry your bags across town."],
              ["shield", "Sealed and logged", "Every bag is labelled, sealed at collection and returned only against your booking reference."],
              ["plane", "Every London airport", "Heathrow, Gatwick, Stansted, Luton and London City, for arrivals, departures and layovers."],
            ].map(([i, t, d], n) => (
              <div key={t} className={`usp rv${n ? ` d${n}` : ""}`}>
                <span className="ic">
                  <Icon name={i} />
                </span>
                <div>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-tint">
        <div className="wrap">
          <div className="head rv">
            <span className="eyebrow">Our services</span>
            <h2>
              <mark>Luggage storage</mark> first, with <mark>removals</mark> and storage when you need them
            </h2>
          </div>
          <div className="grid g4 svc4">
            {svc.map((c, i) => (
              <article key={c.eyebrow} className={`svc rv${i ? ` d${i}` : ""}`}>
                <Link className="svc-img" href={c.href} tabIndex={-1} aria-hidden="true">
                  <Image src={images[c.img].src} alt="" width={1200} height={900} sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 400px" />
                </Link>
                <div className="svc-b">
                  <span className="eyebrow">{c.eyebrow}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <div className="slist">
                    {c.links.map((l) => (
                      <Link key={l} href={l}>
                        {label(l)}
                        <Icon name="arr" />
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="row rv" style={{ justifyContent: "center", marginTop: 36 }}>
            <Link className="btn btn-dark" href="/services">
              View all services
              <Icon name="arr" className="arr" />
            </Link>
          </div>
        </div>
      </section>

      <section className="sec sec-dark on-dark">
        <div className="wrap">
          <div className="head rv">
            <span className="eyebrow">Who we help</span>
            <h2>
              Luggage storage for <mark>everyone visiting or living in London</mark>
            </h2>
          </div>
          <div className="grid g4">
            {who.map((w, n) => (
              <Link key={w.href} className={`who rv${n ? ` d${n}` : ""}`} href={w.href}>
                <Image src={images[w.img].src} alt="" width={1200} height={900} sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 300px" />
                <div>
                  <b>{w.title}</b>
                  <span>{w.text}</span>
                  <em>
                    Find out more <Icon name="arr" />
                  </em>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Steps
        tint={false}
        title="Luggage storage in three simple steps"
        steps={[
          ["Book in minutes", "Tell us how many bags, where to collect and where they need to go, by quote form, phone or WhatsApp. We reply within 15 minutes."],
          ["We collect and store", "Our team collects from your door, seals and labels every bag and keeps it in a monitored facility."],
          ["We deliver when you are ready", "Your bags come back to your hotel, home, station or airport at the time you choose."],
        ]}
        after={
          <Link className="btn btn-lime shine pulse" href="/get-a-quote?s=luggage">
            <Icon name="quote" />
            Book luggage storage
            <Icon name="arr" className="arr" />
          </Link>
        }
      />

      <section className="sec sec-tint">
        <div className="wrap split">
          <Image className="photo rv" src={images.hallway.src} alt={images.hallway.alt} width={1200} height={900} sizes="(max-width: 980px) 100vw, 600px" />
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
            <span className="eyebrow">Who we are</span>
            <h2>A London team that treats your things like our own</h2>
            <p className="lead">
              Boxhubb is a London <mark>luggage storage and removals</mark> company. The same trained team that moves homes collects, stores and delivers your bags, so they are handled with care from the first pick up to the last drop off.
            </p>
            <ul className="ticks">
              {["Collection and delivery across all of London", "One clear price before you book", "Bags sealed, labelled and logged", "Luggage storage and removals from one company"].map((t) => (
                <li key={t}>
                  <Icon name="check" />
                  {t}
                </li>
              ))}
            </ul>
            <Link className="btn btn-dark" href="/who-we-are">
              More about us
              <Icon name="arr" className="arr" />
            </Link>
          </div>
        </div>
      </section>

      <section className="sec sec-forest on-dark">
        <div className="wrap nation">
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
            <span className="eyebrow">Airport luggage</span>
            <h2>
              Land, explore, fly. <mark>We carry the bags.</mark>
            </h2>
            <p className="lead">Arriving early or flying late? We meet you at the terminal, keep your bags while you see London and deliver them to your hotel, or bring stored bags to the airport in time for check in.</p>
            <Link className="btn btn-lime shine" href="/airport-luggage-storage-london">
              Airport luggage storage
              <Icon name="arr" className="arr" />
            </Link>
          </div>
          <div className="rv d1">
            <p style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: ".24em", textTransform: "uppercase", color: "var(--lime)", marginBottom: 16 }}>Airports we cover</p>
            <div className="cities">
              {AIRPORTS.map(([href, name]) => (
                <Link key={href} href={href} style={{ padding: "10px 16px", border: "1px solid rgba(255,255,255,.2)", borderRadius: 999, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
                  {name}
                </Link>
              ))}
              <Link href="/hotel-and-airbnb-luggage-storage-london" style={{ background: "var(--brand)", color: "#fff", borderColor: "var(--brand)", padding: "10px 16px", borderRadius: 999, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>+ hotels, stations and homes</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
            <span className="eyebrow">Why choose Boxhubb</span>
            <h2>
              Easier than a <mark>left luggage locker</mark>
            </h2>
            <p className="lead">With a locker or shop drop point you still carry your bags there and back before it closes. With Boxhubb, your bags are collected from your door and delivered to the next one.</p>
            <Ctas quoteHref="/get-a-quote?s=luggage" quoteLabel="Book luggage storage" />
          </div>
          <div className="cmp rv d1" role="table" aria-label="Boxhubb compared with a left luggage locker">
            <div className="cmp-r cmp-h" role="row">
              <span role="columnheader">What you get</span>
              <span role="columnheader">Boxhubb</span>
              <span role="columnheader">Locker or drop point</span>
            </div>
            {compare.map(([a, b]) => (
              <div key={a} className="cmp-r" role="row">
                <span role="cell">{a}</span>
                <span role="cell">
                  <Icon name="check" />
                  Included
                </span>
                <span role="cell">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sec-tint">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <Image className="photo rv" src={images.sofa.src} alt={images.sofa.alt} width={1200} height={900} sizes="(max-width: 980px) 100vw, 600px" />
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
            <span className="eyebrow">Removals too</span>
            <h2>
              Moving home or office? <mark>Same team, same care.</mark>
            </h2>
            <p className="lead">Boxhubb also moves flats, houses and offices across London and to anywhere in the UK, with packing, furniture assembly and storage, for one fixed price agreed before the day.</p>
            <div className="slist" style={{ width: "100%" }}>
              {["/house-removals-london", "/office-removals-london", "/man-and-van-london", "/removal-prices-london"].map((l) => (
                <Link key={l} href={l}>
                  {label(l)}
                  <Icon name="arr" />
                </Link>
              ))}
            </div>
            <Link className="btn btn-dark" href="/get-a-quote?s=home">
              Get a removals quote
              <Icon name="arr" className="arr" />
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head rv">
            <span className="eyebrow">Areas we serve</span>
            <h2>
              Luggage collection <mark>across London</mark>
            </h2>
            <p className="lead">We collect and deliver bags in every London borough, from central hotels to suburban homes. Choose your area to see how we work there.</p>
          </div>
          <div className="areas rv">
            {towns.map((a) => (
              <Link key={a.slug} className="area" href={`/areas/${a.slug}`}>
                <Icon name="pin" />
                {a.name}
              </Link>
            ))}
          </div>
          <div className="row rv" style={{ marginTop: 28 }}>
            <Link className="btn btn-line" href="/areas">
              View all areas
              <Icon name="arr" className="arr" />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        items={homeFaqs}
        tint
        more={
          <Link className="btn btn-line" href="/faqs">
            All FAQs
            <Icon name="arr" className="arr" />
          </Link>
        }
      />
      <CtaBand />
    </>
  );
}
