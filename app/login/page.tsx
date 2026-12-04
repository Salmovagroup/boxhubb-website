import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/blocks";
import { Icon } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Customer and Team Login | Boxhubb London" },
  description: "Sign in to the Boxhubb London portal to see your booking, documents and updates.",
  robots: { index: false, follow: false },
};

/** Old login address. The header Login button now goes straight to the CRM at /crm/; this page points staff there too. */
export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Login", href: "/login" }]} title="Customer and team login" lead="Boxhubb staff can sign in to the CRM below. Our customer portal is on its way." badges={false} ctas={false} />
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 720 }}>
          <div className="q-card">
            <h2 style={{ fontSize: 26, marginBottom: 8 }}>Need something about your booking?</h2>
            <p style={{ color: "var(--muted)", marginBottom: 20 }}>Until the portal opens, our team can send your quote, booking confirmation and documents straight away.</p>
            <div className="row" style={{ marginBottom: 28 }}>
              <a className="btn btn-dark" href={site.crmUrl} rel="nofollow">
                <Icon name="lock" />
                Staff sign in
              </a>
            </div>
            <div className="row">
              <a className="btn btn-lime shine" href={site.phone.href}>
                <Icon name="phone" />
                Call {site.phone.display}
              </a>
              <a className="btn btn-dark" href={site.whatsapp.href} target="_blank" rel="noopener">
                <Icon name="chat" />
                WhatsApp
              </a>
              <Link className="btn btn-line" href="/contact">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
