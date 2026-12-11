import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badges, Breadcrumbs, Ctas, Icon, JsonLd, PhoneLink, WhatsAppLink, type Crumb } from "@/components/ui";
import type { Faq } from "@/lib/content";
import { labelFor, pathExists } from "@/lib/content";
import { images, type ImageKey } from "@/lib/images";
import { faqSchema } from "@/lib/schema";

export function FaqList({ items, schema = true, openFirst = true }: { items: Pick<Faq, "q" | "a">[]; schema?: boolean; openFirst?: boolean }) {
  if (!items.length) return null;
  const data = faqSchema(items);
  return (
    <>
      <div className="faq rv">
        {items.map((f, i) => (
          <details key={f.q} open={openFirst && i === 0}>
            <summary>
              {f.q}
              <span className="pm">
                <Icon name="plus" />
              </span>
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      {schema && data ? <JsonLd data={data} /> : null}
    </>
  );
}

export function FaqSection({
  items,
  title = "Frequently asked questions",
  eyebrow = "FAQs",
  id = "faqs",
  tint = false,
  more,
}: {
  items: Pick<Faq, "q" | "a">[];
  title?: ReactNode;
  eyebrow?: string;
  id?: string;
  tint?: boolean;
  more?: ReactNode;
}) {
  if (!items.length) return null;
  return (
    <section className={`sec${tint ? " sec-tint" : ""}`} id={id}>
      <div className="wrap">
        <div className="head center rv">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <FaqList items={items} />
        {more ? (
          <div className="row rv" style={{ justifyContent: "center", marginTop: 32 }}>
            {more}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function CtaBand({
  title = (
    <>
      Tell us what you are moving. We reply <mark>within 15 minutes</mark>.
    </>
  ),
  text = "Free, fixed price quotes for removals across London and to anywhere in the UK.",
  img = "van",
}: {
  title?: ReactNode;
  text?: string;
  img?: ImageKey;
}) {
  return (
    <section className="cta on-dark">
      <Image src={images[img].src} alt="" width={1200} height={900} sizes="100vw" />
      <div className="wrap">
        <span className="eyebrow rv">Ready when you are</span>
        <h2 className="rv">{title}</h2>
        <p className="lead rv">{text}</p>
        <div className="rv">
          <Ctas dark />
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  crumbs,
  title,
  lead,
  img,
  badges = true,
  ctas = true,
  children,
  aside,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  lead?: ReactNode;
  img?: ImageKey;
  badges?: boolean;
  ctas?: boolean;
  children?: ReactNode;
  /** Shown in place of the photo, for example the luggage booking form. */
  aside?: ReactNode;
}) {
  if (aside)
    return (
      <section className="ph on-dark ph-book">
        <div className="wrap">
          <div className="ph-l">
            <Breadcrumbs items={crumbs} />
            <h1>{title}</h1>
            {lead ? <p className="lead">{lead}</p> : null}
            {badges ? <Badges /> : null}
            {children}
          </div>
          <div className="ph-aside">{aside}</div>
        </div>
      </section>
    );
  return (
    <section className={`ph on-dark${img ? "" : " solo"}`}>
      <div className="wrap">
        <div className="ph-l">
          <Breadcrumbs items={crumbs} />
          <h1>{title}</h1>
          {lead ? <p className="lead">{lead}</p> : null}
          {badges ? <Badges /> : null}
          {ctas ? <Ctas dark /> : null}
          {children}
        </div>
        {img ? (
          <Image src={images[img].src} alt={images[img].alt} width={1200} height={900} priority sizes="(max-width: 980px) 100vw, 600px" />
        ) : null}
      </div>
    </section>
  );
}

/** Grid of links to other pages. Only links to pages that really exist are shown. */
export function LinkGrid({ links, describe }: { links: (string | { href: string; label?: string; note?: string; code?: string })[]; describe?: (href: string) => string | undefined }) {
  const items = links.map((l) => (typeof l === "string" ? { href: l } : l)).filter((l) => pathExists(l.href));
  return (
    <div className="linkgrid">
      {items.map((l) => {
        const note = l.note ?? describe?.(l.href);
        return (
          <Link key={l.href} href={l.href}>
            {l.code ? <code>{l.code}</code> : null}
            <b>{l.label ?? labelFor(l.href)}</b>
            {note ? <small>{note}</small> : null}
          </Link>
        );
      })}
    </div>
  );
}

/** Service card in the design's tile style. */
export function Tile({ href, icon, title, text, cta = "Learn more", delay = 0 }: { href: string; icon: string; title: string; text: string; cta?: string; delay?: number }) {
  return (
    <Link className={`tile rv${delay ? ` d${delay}` : ""}`} href={href}>
      <span className="ic">
        <Icon name={icon} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      <span className="more">
        {cta} <Icon name="arr" />
      </span>
    </Link>
  );
}

export function SideQuote({ title = "Get a fixed price", text = "Tell us where, when and what. We reply with one clear price and no hidden charges." }: { title?: string; text?: string }) {
  return (
    <div className="side-card dark">
      <span className="eyebrow">Free quote</span>
      <h3>{title}</h3>
      <p>{text}</p>
      <Link className="btn btn-lime shine" href="/get-a-quote">
        <Icon name="quote" />
        Start my quote
      </Link>
      <PhoneLink className="btn btn-ghost btn-sm" />
      <WhatsAppLink className="btn btn-ghost btn-sm" label="WhatsApp photos of your items" />
    </div>
  );
}

export function Steps({ steps, tint = true, title = "Three simple steps, one team from start to finish", after }: { steps?: [string, string][]; tint?: boolean; title?: string; after?: ReactNode }) {
  const s = steps ?? [
    ["Tell us what is moving", "Complete the quote form, call or WhatsApp us. We reply within 15 minutes with a clear, free quote."],
    ["We pack and collect", "Our uniformed team arrives with blankets, wrap and boxes, then packs and loads everything with care."],
    ["We deliver or store", "We take it to your new address or into storage, and bring it back whenever you are ready."],
  ];
  return (
    <section className={`sec${tint ? " sec-tint" : ""}`}>
      <div className="wrap">
        <div className="head center rv">
          <span className="eyebrow">How it works</span>
          <h2>{title}</h2>
        </div>
        <div className="grid g3">
          {s.map(([h, p], i) => (
            <div key={h} className={`step rv${i ? ` d${i}` : ""}`}>
              <div className="n">{String(i + 1).padStart(2, "0")}</div>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
        {after ? (
          <div className="row rv" style={{ justifyContent: "center", marginTop: 40 }}>
            {after}
          </div>
        ) : null}
      </div>
    </section>
  );
}
