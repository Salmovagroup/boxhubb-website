import Link from "next/link";
import { FaqList } from "@/components/blocks";
import { LegalPage } from "@/components/pages/legal";
import { faqsFor } from "@/lib/content";
import { metaFor } from "@/lib/meta";
import { site } from "@/lib/site";

const SLUG = "/terms-and-conditions";
// Kept out of search until Boxhubb confirms deposit, cancellation and claims terms (see CONTENT-TO-CONFIRM.md).
export const metadata = metaFor(SLUG, { noindex: true });

export default function Page() {
  return (
    <LegalPage
      slug={SLUG}
      lead={`The terms that apply when you book a removal, packing or storage service with ${site.name}.`}
      sections={[
        ["Your quote and booking", <p key="a">Your written quote sets out the services, date, price and payment terms. A booking is confirmed when you accept the quote in writing and pay any deposit shown on it. The price is fixed for the inventory and access described. If more items are moved, or access is different from what you told us, we will explain any change before we carry out the extra work.</p>],
        ["Payment", <p key="b">Payment terms, including any deposit and when the balance is due, are shown on your quote. We accept bank transfer and card payments, and we do not ask for cash only payments.</p>],
        ["Changing or cancelling", <p key="c">Tell us as soon as you can if your date changes. We will move your booking where we have availability. Any charges for late changes or cancellation are shown on your quote, and the closer to the move date, the higher they may be.</p>],
        ["Your responsibilities", <ul key="d" className="tick-list"><li>Give us accurate details of what is moving and the access at each address.</li><li>Make sure there is legal parking for the van, or ask us to arrange a parking suspension.</li><li>Keep cash, jewellery, documents and medication with you.</li><li>Empty and defrost fridges and freezers and disconnect appliances before we arrive.</li><li>Do not ask us to move dangerous or illegal goods, such as gas bottles, fuel or paint.</li></ul>],
        [
          "Insurance and claims",
          <p key="e">
            Our insurance cover and how to make a claim are explained on our <Link href="/insurance-and-guarantees">insurance and guarantees</Link> page. Please note any damage on the paperwork on the day and tell us in writing with photos as soon as you can.
          </p>,
        ],
        ["Storage", <p key="f">Storage charges, and how often they are billed, are shown on your quote. We will give you notice before any price change. You can ask for your items back at any time once storage charges are paid.</p>],
        ["Complaints", <p key="g">If something is not right, contact us at {site.email} or on {site.phone.display}. A manager will look into it and reply as quickly as possible.</p>],
        ["Common questions", <FaqList key="h" items={faqsFor(SLUG)} />],
      ]}
    />
  );
}
