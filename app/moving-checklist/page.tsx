import Link from "next/link";
import { CoreContent } from "@/components/pages/core";
import { PrintButton } from "@/components/PrintButton";
import { metaFor } from "@/lib/meta";

const SLUG = "/moving-checklist";
export const metadata = metaFor(SLUG, { img: "packing" });

const list = (items: React.ReactNode[]) => (
  <ul className="tick-list">
    {items.map((x, i) => (
      <li key={i}>{x}</li>
    ))}
  </ul>
);

export default function Page() {
  return (
    <CoreContent
      slug={SLUG}
      img="packing"
      schemaType="WebPage"
      lead="A week by week plan for moving house in London, from the day you agree a date to your first week in the new place. Work through it at your own pace, or print it and tick things off."
      faqs={{ fallbackCategories: ["Booking and planning"], min: 3, max: 5 }}
      sources={[
        { label: "GOV.UK: Change the address on your driving licence", url: "https://www.gov.uk/change-address-driving-licence" },
        { label: "GOV.UK: Council Tax", url: "https://www.gov.uk/council-tax" },
      ]}
      own={{
        "Eight weeks before": list([
          <>Get two or three quotes, or book a free <Link href="/video-survey">video survey</Link> for a fixed price.</>,
          "Decide what you will pack yourself and what you want packed for you.",
          "Start decluttering room by room: sell, donate or recycle what you will not take.",
          "If you rent, check your notice period and give notice in writing.",
          "Check whether either street needs a parking suspension and how much notice your council needs.",
        ]),
        "Four weeks before": list([
          <>Confirm your removal date and book any <Link href="/storage-during-your-move">storage</Link> you need.</>,
          <>Order boxes and materials, or let us bring them. See <Link href="/packing-materials-london">boxes and materials</Link>.</>,
          <>Apply for a parking suspension, or ask us to arrange it. Read our <Link href="/parking-suspension-for-removals-london">parking suspension guide</Link>.</>,
          "Book lift and loading bay slots with both buildings and ask what paperwork they need.",
          "Start packing rooms and items you rarely use: lofts, spare rooms, books and seasonal clothes.",
        ]),
        "Two weeks before": list([
          "Tell your bank, employer, GP, dentist, insurers and subscriptions about your new address.",
          "Arrange Royal Mail redirection so post follows you.",
          "Tell your energy, water and broadband providers your moving date and book meter readings.",
          "Register for Council Tax with your new council and tell your old one when you leave.",
          "Use up frozen food and plan simple meals for the last week.",
        ]),
        "One week before": list([
          "Pack everything except daily essentials, and label each box with its room.",
          "Pack a first night box: bedding, chargers, kettle, mugs, toiletries, medication and a change of clothes.",
          "Defrost the fridge and freezer at least 24 hours before the move.",
          "Confirm arrival time, parking and access with your removal team.",
          "Arrange childcare or pet care for moving day if you can.",
        ]),
        "Moving day": list([
          "Be ready when the crew arrives and walk them round so they know what is going and what is staying.",
          "Keep documents, keys, valuables and medication with you, not on the van.",
          "Take final meter readings and photos at your old home.",
          "Check every room, cupboard and the loft before the van leaves.",
          "At the new home, tell the crew which room each piece of furniture goes in.",
        ]),
        "After you move": list([
          "Take meter readings and photos at your new home on the first day.",
          "Unpack the kitchen and bedrooms first, then work through the rest.",
          "Update your address on your driving licence and vehicle log book.",
          "Register with a local GP and dentist if you have moved area.",
          "Leave your removal company a review to help other Londoners choose.",
        ]),
        "Download the printable PDF": (
          <>
            <p>Print this checklist, or choose &quot;Save as PDF&quot; in the print window to keep a copy on your phone.</p>
            <div style={{ marginTop: 16 }}>
              <PrintButton />
            </div>
          </>
        ),
      }}
    />
  );
}
