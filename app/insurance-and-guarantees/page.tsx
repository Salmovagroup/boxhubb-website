import Link from "next/link";
import { CoreContent } from "@/components/pages/core";
import { metaFor } from "@/lib/meta";
import { site } from "@/lib/site";

const SLUG = "/insurance-and-guarantees";
export const metadata = metaFor(SLUG, { img: "sofa" });

export default function Page() {
  return (
    <CoreContent
      slug={SLUG}
      img="sofa"
      lead={`Every ${site.name} move is insured. Here is what our cover includes, what it does not, the promises we make on every job and what to do if something goes wrong.`}
      faqs={{ fallbackCategories: ["Insurance and trust"], min: 4, max: 6 }}
      sources={[{ label: "British Association of Removers: moving advice", url: "https://bar.co.uk/" }]}
      own={{
        "Goods in transit insurance": (
          <p>
            Goods in transit insurance covers your belongings while they are loaded on our vans and on the road, from the moment they leave your home to the moment they arrive at your new address or our storage. Ask us for the cover level and terms when you book, and we will confirm them in writing with your quote.
          </p>
        ),
        "Public liability cover": (
          <p>
            Public liability insurance covers damage to property, such as walls, floors and lifts, and injury to other people while our crew is working at your home or building. Many London buildings ask for a certificate before a move. Send us the managing agent&apos;s details and we will email it to them.
          </p>
        ),
        "What is and is not covered": (
          <>
            <p>Our cover is designed for items our crew packs, handles and moves. Some things are treated differently:</p>
            <ul className="tick-list">
              <li>Items you pack yourself are usually covered for damage caused by handling, not for breakage inside a box packed by you.</li>
              <li>Cash, jewellery, important documents and medication should travel with you, not on the van.</li>
              <li>Very high value items such as fine art or antiques should be listed with their value before the move.</li>
              <li>Wear and tear, items that were already damaged and mechanical faults in appliances are not covered.</li>
            </ul>
            <p>
              The full details are in our <Link href="/terms-and-conditions">terms and conditions</Link>. If anything is unclear, ask us before the day.
            </p>
          </>
        ),
        "Our service guarantee": (
          <ul className="tick-list">
            <li>One fixed price agreed in writing. If the inventory and access match what you told us, the price does not change on the day.</li>
            <li>We arrive in the agreed time window, or we call you ahead to explain.</li>
            <li>Floors, doors and banisters are protected before we carry anything.</li>
            <li>Furniture we take apart is rebuilt at your new home.</li>
          </ul>
        ),
        "How to make a claim": (
          <ol className="steps-list">
            <li>Tell the crew straight away if you notice damage, and note it on the paperwork before they leave.</li>
            <li>Email us at {site.email} with photos, a description and your booking reference, within the time set out in our terms.</li>
            <li>A manager will review the claim, may arrange to inspect the item, and will reply with next steps.</li>
            <li>Where we are responsible, we arrange a repair, replacement or payment in line with our cover.</li>
          </ol>
        ),
      }}
    />
  );
}
