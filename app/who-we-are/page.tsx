import Link from "next/link";
import { CoreContent } from "@/components/pages/core";
import { metaFor } from "@/lib/meta";
import { site } from "@/lib/site";

const SLUG = "/who-we-are";
export const metadata = metaFor(SLUG, { img: "suitcases" });

export default function Page() {
  return (
    <CoreContent
      slug={SLUG}
      img="suitcases"
      schemaType="AboutPage"
      lead={`${site.name} is a London luggage storage and removals company. We collect, store and deliver bags across London and its airports, and we move homes and businesses too, with one team looking after you from the first call to the last delivery.`}
      faqs={{ fallbackCategories: ["About Boxhubb London"], min: 3, max: 6 }}
      own={{
        "Our story": (
          <>
            <p>
              {site.name} is run by {site.legalName}, a company registered in England and Wales (company number {site.companyNumber}) with its office in {site.address.locality}, {site.address.city}. We started with a simple idea: moving in London is hard enough, so the removal company should make it easier, not add to the stress.
            </p>
            <p>
              London moves are rarely straightforward. There are fourth floor flats with no lift, streets with nowhere to park, buildings with strict moving hours and completion dates that change at the last minute. We plan for all of that before the day, so the move itself runs calmly and on time.
            </p>
            <p>
              Today we move flats, family homes and offices across all 32 London boroughs and to anywhere in the UK, and we can store your belongings between moves.
            </p>
          </>
        ),
        "Our promise to every customer": (
          <ul className="tick-list">
            <li>
              <strong>One clear, fixed price</strong> agreed in writing before the day, with no hidden extras.
            </li>
            <li>
              <strong>A reply within 15 minutes</strong> when you ask for a quote by phone, WhatsApp or our <Link href="/get-a-quote">quote form</Link>.
            </li>
            <li>
              <strong>Care for your home</strong>: floors, doors and banisters protected before we carry anything.
            </li>
            <li>
              <strong>Honest advice</strong>, even when that means a smaller van or a <Link href="/man-and-van-london">man and van</Link> instead of a full removal.
            </li>
          </ul>
        ),
        "Our vans and equipment": (
          <p>
            Every crew arrives with furniture blankets, stretch wrap, straps, mattress and sofa covers, floor protection and the tools to take apart and rebuild beds, wardrobes and desks. We send the van size that fits your inventory, from a Luton van for a flat to larger vehicles for family homes and offices.
          </p>
        ),
        "Insurance and accreditations": (
          <p>
            Every move is covered by goods in transit insurance while your belongings are on our vans and public liability insurance while we work in your home. We are happy to send a certificate of insurance to your building manager. Read more on our <Link href="/insurance-and-guarantees">insurance and guarantees</Link> page.
          </p>
        ),
        "Our values": (
          <ul className="tick-list">
            <li>
              <strong>Care</strong>: we treat every item as if it were our own.
            </li>
            <li>
              <strong>Clarity</strong>: you always know the price, the plan and who is coming.
            </li>
            <li>
              <strong>Reliability</strong>: we turn up when we say we will and keep you updated on the day.
            </li>
            <li>
              <strong>Respect</strong>: for your home, your neighbours and your building&apos;s rules.
            </li>
          </ul>
        ),
        "Careers with Boxhubb": (
          <p>
            We are always happy to hear from careful, reliable movers, drivers and packers who live in or near London. Send a short note about your experience to <a href={`mailto:${site.email}?subject=Careers`}>{site.email}</a>.
          </p>
        ),
      }}
      related={["/reviews", "/insurance-and-guarantees", "/services", "/areas", "/faqs"]}
      relatedTitle="Find out more"
    />
  );
}
