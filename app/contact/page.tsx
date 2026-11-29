import Link from "next/link";
import { CtaBand, FaqSection, PageHero } from "@/components/blocks";
import { ContactForm } from "@/components/ContactForm";
import { Icon, JsonLd } from "@/components/ui";
import { pageFaqs } from "@/components/templates";
import { getPage } from "@/lib/content";
import { metaFor } from "@/lib/meta";
import { webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const SLUG = "/contact";
export const metadata = metaFor(SLUG, { img: "handshake" });

export default function Page() {
  const page = getPage(SLUG);
  const faqs = pageFaqs(SLUG, { fallbackTargets: ["/get-a-quote", "/video-survey"], min: 4, max: 6 });
  const addr = `${site.address.street}, ${site.address.locality}, ${site.address.city} ${site.address.postcode}`;
  return (
    <>
      <JsonLd data={webPageSchema({ type: "ContactPage", name: page.h1, description: page.description, path: SLUG })} />
      <PageHero
        crumbs={[{ name: "Contact us", href: SLUG }]}
        title={
          <>
            <mark>Contact</mark> our London removals team
          </>
        }
        lead="Call, WhatsApp or email us about your move. Our average response time is 10 minutes."
        img="handshake"
      />
      <section className="sec">
        <div className="wrap split" style={{ alignItems: "start" }}>
          <div className="grid rv" style={{ gap: 14 }}>
            <h2 className="sr-only">Call or WhatsApp us</h2>
            <a className="cc" href={site.phone.href}>
              <span className="ic">
                <Icon name="phone" className="ring" />
              </span>
              <span>
                <small>Call us</small>
                <b>{site.phone.display}</b>
              </span>
            </a>
            <a className="cc" href={site.whatsapp.href} target="_blank" rel="noopener">
              <span className="ic">
                <Icon name="chat" />
              </span>
              <span>
                <small>WhatsApp, including photos of your items</small>
                <b>{site.whatsapp.display}</b>
              </span>
            </a>
            <a className="cc" href={`mailto:${site.email}`}>
              <span className="ic">
                <Icon name="mail" />
              </span>
              <span>
                <small>Email</small>
                <b>{site.email}</b>
              </span>
            </a>
            <a className="cc" href={site.mapUrl} target="_blank" rel="noopener">
              <span className="ic">
                <Icon name="pin" />
              </span>
              <span>
                <small>Our office address, open in Google Maps</small>
                <b>{addr}</b>
              </span>
            </a>
            <div className="pt" style={{ alignItems: "center" }}>
              <span className="dot" style={{ margin: "0 8px" }} />
              <div>
                <b>Opening hours</b>
                <p>{site.hours}. Moves can be booked for weekdays, evenings and weekends.</p>
              </div>
            </div>
            <div className="pt" style={{ alignItems: "center" }}>
              <Icon name="video" />
              <div>
                <b>Book a free video survey</b>
                <p>
                  Show us your home on a 15 minute call and get an exact price. <Link href="/video-survey">How video surveys work</Link>.
                </p>
              </div>
            </div>
          </div>
          <div className="rv d1">
            <ContactForm />
          </div>
        </div>
      </section>
      <FaqSection items={faqs} title="Before you get in touch" tint />
      <CtaBand
        title={
          <>
            Prefer a price straight away? <mark>Get your free quote.</mark>
          </>
        }
      />
    </>
  );
}
