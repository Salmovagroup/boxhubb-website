import { Suspense } from "react";
import { FaqSection, PageHero, Steps } from "@/components/blocks";
import { QuoteForm } from "@/components/QuoteForm";
import { JsonLd } from "@/components/ui";
import { pageFaqs } from "@/components/templates";
import { getPage } from "@/lib/content";
import { metaFor } from "@/lib/meta";
import { webPageSchema } from "@/lib/schema";

const SLUG = "/get-a-quote";
export const metadata = metaFor(SLUG, { img: "handshake" });

export default function Page() {
  const page = getPage(SLUG);
  const faqs = pageFaqs(SLUG, { fallbackCategories: ["Booking and planning"], min: 4, max: 6 });
  return (
    <>
      <JsonLd data={webPageSchema({ type: "ContactPage", name: page.h1, description: page.description, path: SLUG })} />
      <PageHero
        crumbs={[{ name: "Free quote", href: SLUG }]}
        title={
          <>
            Get your <mark>free removal quote</mark> in four quick steps
          </>
        }
        lead="Tell us about your move and we will reply with one clear, fixed price in around 10 minutes. No obligation, and no hidden extras."
        ctas={false}
      />
      <section className="sec sec-tint" style={{ paddingTop: 56 }} aria-label="Quote form">
        <Suspense fallback={<div className="wrap q" style={{ minHeight: 600 }} />}>
          <QuoteForm />
        </Suspense>
      </section>
      <Steps
        tint={false}
        title="What happens next"
        steps={[
          ["We check your details", "A member of our London team reviews your move, the access at both addresses and the parking."],
          ["You get a fixed price", "We reply in around 10 minutes with one clear price. For larger homes we may suggest a free video survey first."],
          ["We book your date", "Happy with the price? We confirm your date in writing and send a checklist to help you prepare."],
        ]}
      />
      <FaqSection items={faqs} title="Questions about your quote" tint />
    </>
  );
}
