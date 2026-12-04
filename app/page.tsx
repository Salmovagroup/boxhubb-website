import Image from "next/image";
import Link from "next/link";
import { CtaBand, FaqSection, Steps } from "@/components/blocks";
import { Ctas, Icon, JsonLd } from "@/components/ui";
import { areaBySlug } from "@/content/areas";
import { routes } from "@/content/routes";
import { luggageBySlug } from "@/content/luggage";
import { faqs, findPage } from "@/lib/content";
import { images } from "@/lib/images";
import { metaFor } from "@/lib/meta";
import { webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata = metaFor("/");

const HOME_FAQ_IDS = [1, 9, 48, 104, 34, 82];
const SWAP = ["removals", "house moves", "office moves", "man and van"];
const TOWNS = ["westminster", "kensington", "chelsea", "camden", "islington", "hackney", "shoreditch", "canary-wharf", "greenwich", "stratford", "clapham", "battersea", "wandsworth", "wimbledon", "richmond", "fulham", "hammersmith", "ealing", "hampstead", "croydon"];

const need = [
  { href: "/house-removals-london", icon: "home", title: "House removals", note: "Whole homes, any size" },
  { href: "/flat-removals-london", icon: "building", title: "Flat removals", note: "Stairs, lifts and blocks" },
  { href: "/man-and-van-london", icon: "sofa", title: "Man and van", note: "Single items, small loads" },
  { href: "/office-removals-london", icon: "case", title: "Office removals", note: "Planned around your hours" },
];

const svc = [
  {
    eyebrow: "Home moves",
    img: "sofa" as const,
    href: "/house-removals-london",
    title: "Moving home? We do the heavy lifting",
    text: "Flats, houses and single items, wrapped, protected and moved by a friendly uniformed team.",
    links: ["/house-removals-london", "/flat-removals-london", "/man-and-van-london", "/long-distance-removals"],
  },
  {
    eyebrow: "Business moves",
    img: "office" as const,
    href: "/office-removals-london",
    title: "Office moves, handled end to end",
    text: "Desks, IT equipment and documents labelled, moved and set up with minimal disruption to your working day.",
    links: ["/office-removals-london", "/commercial-removals-london", "/it-relocation-london", "/shop-removals-london"],
  },
  {
    eyebrow: "Packing and storage",
    img: "packing" as const,
    href: "/packing-services-london",
    title: "Packing and storage when you need it",
    text: "Proper boxes, paper and wrap, a full or part packing service, and storage if your dates do not line up.",
    links: ["/packing-services-london", "/packing-materials-london", "/storage-london", "/storage-during-your-move"],
  },
  {
    eyebrow: "Luggage and parcels",
    img: "suitcases" as const,
    href: "/luggage-storage-london",
    title: "Luggage stored and delivered to your door",
    text: "Suitcases collected from your hotel or home, stored safely and brought to the airport, station or your next stay.",
    links: ["/luggage-storage-london", "/luggage-collection-and-delivery-london", "/airport-luggage-storage-london", "/special-item-storage-london"],
  },
];

const who = [
  { img: "family" as const, title: "Homeowners and renters", text: "House and flat moves, packed and protected.", href: "/sectors/homeowners-and-families" },
  { img: "suitcases" as const, title: "Students", text: "Halls, house shares and summer storage.", href: "/sectors/students-and-universities" },
  { img: "office" as const, title: "Businesses", text: "Office, shop and commercial removals.", href: "/sectors/corporate-offices" },
  { img: "handshake" as const, title: "Landlords and agents", text: "A reliable partner for your tenants and clients.", href: "/sectors/landlords-and-letting-agents" },
];

const compare: [string, string][] = [
  ["One fixed price agreed before the day", "Hourly hire, fuel and extras on top"],
  ["Packing service available", "You pack everything"],
  ["Trained team does the heavy lifting", "You lift and load"],
  ["Furniture wrapped and protected", "Borrowed blankets, if any"],
  ["Parking suspensions planned for you", "You sort the parking"],
  ["Goods in transit insurance", "Your own risk"],
];

const label = (href: string) => luggageBySlug.get(href)?.name ?? findPage(href)?.h1.replace(/ \| .*/, "").replace(/ in London$/i, "") ?? href;

export default function Home() {
  const homeFaqs = HOME_FAQ_IDS.map((id) => faqs.find((f) => f.id === id)).filter((f): f is NonNullable<typeof f> => Boolean(f));
  const towns = TOWNS.map((s) => areaBySlug.get(s)).filter((a): a is NonNullable<typeof a> => Boolean(a));
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Removals London | Boxhubb London", description: site.description, path: "/" })} />

      <section className="hero">
        <div className="wrap">
          <div className="hero-g">
            <div className="hero-l">
              <span className="chip">
                <span className="dot" />
                Average response time: 10 mins
              </span>
              <h1>
                London{" "}
                <span className="swap" id="swap" data-words={SWAP.join("|")}>
                  {SWAP[0]}
                </span>
                <br />
                handled with care.
              </h1>
              <p className="lead">
                From a single sofa to a full family home or office, our uniformed team packs, moves and protects your belongings across all 32 London boroughs. <mark>One fixed price, agreed before the day.</mark>
              </p>
              <Ctas />
              <div className="row">
                <span className="chip">
                  <Icon name="shield" />
                  Fully insured
                </span>
                <span className="chip">
                  <Icon name="globe" />
                  London and nationwide
                </span>
                <span className="chip">
                  <Icon name="check" />
                  Free, no obligation quotes
                </span>
              </div>
            </div>
            <div className="hero-img">
              <Image src={images.handshake.src} alt={images.handshake.alt} width={1200} height={900} priority sizes="(max-width: 980px) 100vw, 600px" />
              <div className="float f1">
                <span className="ic">
                  <Icon name="bolt" />
                </span>
                <span>
                  <b>Replies in ~10 mins</b>
                  <small>Call, WhatsApp or quote form</small>
                </span>
              </div>
              <div className="float f2">
                <span className="ic">
                  <Icon name="globe" />
                </span>
                <span>
                  <b>Nationwide</b>
                  <small>London and across the UK</small>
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

      <div className="mq" aria-label="Areas we serve">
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
              ["bolt", "10 minute response", "Our average reply time to calls, WhatsApp messages and quote requests."],
              ["quote", "One fixed price", "Crew, van, fuel, materials, insurance, Congestion Charge and ULEZ all included."],
              ["shield", "Fully insured", "Goods in transit and public liability cover on every move."],
              ["globe", "London and nationwide", "Based in Covent Garden, moving customers to anywhere in the UK."],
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
              <mark>Removals</mark>, <mark>storage</mark> and luggage services under one roof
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
              Moving and storage for <mark>every kind of customer</mark>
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
        after={
          <Link className="btn btn-lime shine pulse" href="/get-a-quote">
            <Icon name="quote" />
            Start my free quote
            <Icon name="arr" className="arr" />
          </Link>
        }
      />

      <section className="sec sec-tint">
        <div className="wrap split">
          <Image className="photo rv" src={images.packing.src} alt={images.packing.alt} width={1200} height={900} sizes="(max-width: 980px) 100vw, 600px" />
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
            <span className="eyebrow">Who we are</span>
            <h2>A London team that treats your things like our own</h2>
            <p className="lead">
              Boxhubb brings <mark>removals, packing and storage</mark> together, so one team can pack, move and look after your belongings from the first box to the last delivery.
            </p>
            <ul className="ticks">
              {["Careful packing with proper materials", "One fixed price agreed before we start", "Uniformed, friendly movers", "Removals and storage from one company"].map((t) => (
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
            <span className="eyebrow">Nationwide service</span>
            <h2>
              Based in London. <mark>Moving the whole UK.</mark>
            </h2>
            <p className="lead">We move homes across London every day, and carry out long distance removals to and from anywhere in mainland Britain with the same crew door to door.</p>
            <Link className="btn btn-lime shine" href="/long-distance-removals">
              Long distance removals
              <Icon name="arr" className="arr" />
            </Link>
          </div>
          <div className="rv d1">
            <p style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: ".24em", textTransform: "uppercase", color: "var(--lime)", marginBottom: 16 }}>Moves from London to, including</p>
            <div className="cities">
              {routes.slice(0, 12).map((r) => (
                <Link key={r.slug} href={r.slug} style={{ padding: "10px 16px", border: "1px solid rgba(255,255,255,.2)", borderRadius: 999, fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
                  {r.city}
                </Link>
              ))}
              <span style={{ background: "var(--brand)", color: "#fff", borderColor: "var(--brand)" }}>+ everywhere in between</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split" style={{ alignItems: "center" }}>
          <div className="rv" style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "flex-start" }}>
            <span className="eyebrow">Why choose Boxhubb</span>
            <h2>
              Easier than <mark>hiring a van</mark> and doing it yourself
            </h2>
            <p className="lead">With van hire you do the packing, lifting, driving and parking. With Boxhubb, one trained team does it all for one fixed price.</p>
            <Ctas />
          </div>
          <div className="cmp rv d1" role="table" aria-label="Boxhubb compared with doing it yourself">
            <div className="cmp-r cmp-h" role="row">
              <span role="columnheader">What you get</span>
              <span role="columnheader">Boxhubb</span>
              <span role="columnheader">Do it yourself</span>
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
        <div className="wrap">
          <div className="head rv">
            <span className="eyebrow">Removal prices guide</span>
            <h2>
              What does a <mark>London move</mark> cost?
            </h2>
            <p className="lead">Typical 2026 London prices by home size, from Compare My Move market data. Your Boxhubb price is fixed after a free survey, with everything included.</p>
          </div>
          <div className="grid g4">
            {[
              ["One bed flat", "£295 to £507"],
              ["Two bed home", "£705 to £1,269"],
              ["Three bed house", "£1,179 to £2,179"],
              ["Four or five bed", "£1,650 to £3,454"],
            ].map(([k, v], n) => (
              <div key={k} className={`size rv${n ? ` d${n}` : ""}`}>
                <b style={{ marginTop: 0 }}>{k}</b>
                <div className="sq" style={{ fontSize: 26 }}>{v}</div>
                <div className="bx">
                  <i style={{ width: `${25 * (n + 1)}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="row rv" style={{ marginTop: 32 }}>
            <Link className="btn btn-lime shine" href="/video-survey">
              <Icon name="video" />
              Book a free video survey
            </Link>
            <Link className="btn btn-line" href="/removal-prices-london">
              Full London prices guide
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
              <mark>Removals</mark> across London
            </h2>
            <p className="lead">From central London to the suburbs, and nationwide. Choose your area to see how we work there.</p>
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
