"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui";
import { images, type ImageKey } from "@/lib/images";
import { areasMenu, contactMenu, sectorsMenu, servicesMenu, whoWeAreMenu, type RichLink } from "@/lib/nav";
import { site } from "@/lib/site";

type MenuKey = "who" | "services" | "areas" | "sectors" | "contact";

const SECTIONS: { key: MenuKey; match: RegExp }[] = [
  { key: "who", match: /^\/(who-we-are|reviews|insurance-and-guarantees|faqs|moving-checklist|blog)/ },
  { key: "services", match: /^\/(services|.*-london$|long-distance|part-load|european|storage|removals-london-to)/ },
  { key: "areas", match: /^\/areas/ },
  { key: "sectors", match: /^\/sectors/ },
  { key: "contact", match: /^\/(contact|get-a-quote|video-survey|removal-prices|parking-suspension)/ },
];

function RichLinks({ links }: { links: RichLink[] }) {
  return (
    <div className="mlinks">
      {links.map((l) => (
        <Link key={l.href} className="ml" href={l.href}>
          <span className="ic">
            <Icon name={l.icon} />
          </span>
          <span>
            <b>{l.label}</b>
            <small>{l.note}</small>
          </span>
        </Link>
      ))}
    </div>
  );
}

function Feature({ img, title, text, href, cta }: { img: ImageKey; title: string; text: string; href: string; cta: string }) {
  return (
    <aside className="mfeat">
      <Image src={images[img].src} alt="" width={680} height={510} sizes="340px" />
      <div>
        <b>{title}</b>
        <p>{text}</p>
        <Link className="btn btn-lime btn-sm shine" href={href}>
          {cta}
        </Link>
      </div>
    </aside>
  );
}

function Mega({ eyebrow, all, children, tip, feature }: { eyebrow: string; all?: [string, string]; children: ReactNode; tip?: [string, string, string]; feature: ReactNode }) {
  return (
    <div className="mega">
      <div className="wrap">
        <div>
          <div className="mega-h">
            <span className="eyebrow">{eyebrow}</span>
            {all ? <Link href={all[0]}>{all[1]} →</Link> : null}
          </div>
          {children}
          {tip ? (
            <div className="pt" style={{ margin: "14px 14px 0", padding: "14px 18px", alignItems: "center", gap: 10, fontSize: 14 }}>
              <span style={{ fontWeight: 500 }}>{tip[0]}</span>
              <Link href={tip[2]} style={{ fontWeight: 700 }}>
                {tip[1]} →
              </Link>
            </div>
          ) : null}
        </div>
        {feature}
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setOpen(null);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setDrawer(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const current = SECTIONS.find((s) => s.match.test(pathname))?.key;

  const item = (key: MenuKey, label: string, mega: ReactNode) => (
    <li
      className={`hm${open === key ? " open" : ""}`}
      onMouseEnter={() => {
        if (timer.current) clearTimeout(timer.current);
        setOpen(key);
      }}
      onMouseLeave={() => {
        timer.current = setTimeout(() => setOpen((o) => (o === key ? null : o)), 140);
      }}
    >
      <button className={`nl${current === key ? " act" : ""}`} type="button" aria-expanded={open === key} onClick={() => setOpen((o) => (o === key ? null : key))}>
        {label}
        <Icon name="chev" />
      </button>
      {mega}
    </li>
  );

  return (
    <>
      <header className={`hdr${scrolled ? " scrolled" : ""}`} id="hdr">
        <div className="top">
          <div className="wrap">
            <div className="top-l">
              <span>
                <span className="dot" />
                Average response time: 15 mins
              </span>
              <span>
                <Icon name="globe" />
                All of London and nationwide
              </span>
            </div>
            <div className="top-r">
              <a href={site.phone.href}>
                <Icon name="phone" />
                {site.phone.display}
              </a>
              <a className="hide-m" href={`mailto:${site.email}`}>
                <Icon name="mail" />
                {site.email}
              </a>
              <a href={site.whatsapp.href} target="_blank" rel="noopener">
                <Icon name="chat" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="bar">
          <div className="wrap">
            <Link className="logo" href="/" aria-label={`${site.name} home`}>
              <Image src="/images/boxhubb-logo.png" alt={`${site.legalName} Storage and Removals`} width={196} height={44} priority />
            </Link>
            <ul className="nav">
              <li>
                <Link className={`nl${pathname === "/" ? " act" : ""}`} href="/" aria-current={pathname === "/" ? "page" : undefined}>
                  Home
                </Link>
              </li>
              {item(
                "who",
                "Who We Are",
                <Mega eyebrow="Who we are" all={["/who-we-are", "About Boxhubb"]} tip={["Planning a move?", "Read our moving checklist", "/moving-checklist"]} feature={<Feature img="family" title="One team from the first box to the last" text="Trained, uniformed movers who treat your things like their own." href="/get-a-quote" cta="Get a free quote" />}>
                  <RichLinks links={whoWeAreMenu.flatMap((g) => g.links)} />
                </Mega>,
              )}
              {item(
                "services",
                "Services",
                <Mega eyebrow="Services" all={["/services", "View all services"]} tip={["Not sure which service you need?", "Talk to our team", "/contact"]} feature={<Feature img="suitcases" title="Bags collected from your door" text="Tell us how many bags and where to collect them. We reply within 15 minutes." href="/get-a-quote?s=luggage" cta="Book luggage storage" />}>
                  <div className="mcols c5">
                    {servicesMenu.map((g) => (
                      <div key={g.title}>
                        <h5>{g.title}</h5>
                        {g.links.map((l) => (
                          <Link key={l.href} href={l.href}>
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </Mega>,
              )}
              {item(
                "areas",
                "Areas",
                <Mega eyebrow="Areas we serve" all={["/areas", "View all areas"]} tip={["Flying in or out?", "Airport luggage storage", "/airport-luggage-storage-london"]} feature={<Feature img="van" title="All 32 London boroughs and the City" text="Luggage collection and removals from local teams who know every part of London." href="/areas" cta="Find your area" />}>
                  <div className="mcols c5">
                    {areasMenu.map((r) => (
                      <div key={r.title}>
                        <h5>
                          <Link href={r.href}>{r.title}</Link>
                        </h5>
                        {r.links.map((l) => (
                          <Link key={l.href} href={l.href}>
                            {l.label}
                            <small>{l.code}</small>
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </Mega>,
              )}
              {item(
                "sectors",
                "Sectors",
                <Mega eyebrow="Sectors" all={["/sectors", "View all sectors"]} tip={["Planning an office move?", "Office removals", "/office-removals-london"]} feature={<Feature img="office" title="Office moves, handled end to end" text="IT equipment, furniture and documents labelled, moved and set up." href="/get-a-quote" cta="Get a business quote" />}>
                  <RichLinks links={sectorsMenu.flatMap((g) => g.links)} />
                </Mega>,
              )}
              {item(
                "contact",
                "Contact Us",
                <Mega eyebrow="Contact us" all={["/contact", "All contact options"]} feature={<Feature img="handshake" title={`Speak to the team on ${site.phone.display}`} text="Or send photos on WhatsApp for a faster quote." href="/contact" cta="Contact us" />}>
                  <RichLinks links={contactMenu.flat()} />
                </Mega>,
              )}
            </ul>
            <div className="hact">
              <a className="btn btn-line btn-sm" href={site.crmUrl} rel="nofollow">
                <Icon name="lock" />
                Login
              </a>
              <Link className="btn btn-lime btn-sm shine" href="/get-a-quote">
                Free Quote
                <Icon name="arr" className="arr" />
              </Link>
              <button className="burger" type="button" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}>
                <Icon name="menu" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`drawer${drawer ? " on" : ""}`} aria-hidden={!drawer}>
        <div className="drawer-h">
          <Image src="/images/boxhubb-logo.png" alt={site.legalName} width={160} height={36} />
          <button className="burger" type="button" aria-label="Close menu" style={{ display: "inline-flex" }} onClick={() => setDrawer(false)}>
            <Icon name="x" />
          </button>
        </div>
        <div className="drawer-b">
          <Link className="dl" href="/">
            Home
            <Icon name="right" />
          </Link>
          <details>
            <summary>
              Who We Are
              <Icon name="chev" />
            </summary>
            <div className="sub">
              {whoWeAreMenu.flatMap((g) => g.links).map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
          <details>
            <summary>
              Services
              <Icon name="chev" />
            </summary>
            <div className="sub">
              <Link href="/services">
                <b>All services</b>
              </Link>
              {servicesMenu.flatMap((g) => g.links.slice(0, 4)).map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
          <details>
            <summary>
              Areas
              <Icon name="chev" />
            </summary>
            <div className="sub">
              <Link href="/areas">
                <b>All areas</b>
              </Link>
              {areasMenu.map((r) => (
                <Link key={r.href} href={r.href}>
                  {r.title}
                </Link>
              ))}
            </div>
          </details>
          <details>
            <summary>
              Sectors
              <Icon name="chev" />
            </summary>
            <div className="sub">
              <Link href="/sectors">
                <b>All sectors</b>
              </Link>
              {sectorsMenu.flatMap((g) => g.links).map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
          <details>
            <summary>
              Contact Us
              <Icon name="chev" />
            </summary>
            <div className="sub">
              {contactMenu.flat().map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
          </details>
          <a className="dl" href={site.crmUrl} rel="nofollow">
            Login
            <Icon name="lock" />
          </a>
        </div>
        <div className="drawer-f">
          <Link className="btn btn-lime shine" href="/get-a-quote">
            <Icon name="quote" />
            Get a Free Quote
          </Link>
          <a className="btn btn-dark btn-sm" href={site.phone.href}>
            <Icon name="phone" />
            Call
          </a>
          <a className="btn btn-line btn-sm" href={site.whatsapp.href} target="_blank" rel="noopener">
            <Icon name="chat" />
            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
