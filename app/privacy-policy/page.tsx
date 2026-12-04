import Link from "next/link";
import { LegalPage } from "@/components/pages/legal";
import { metaFor } from "@/lib/meta";
import { site } from "@/lib/site";

const SLUG = "/privacy-policy";
export const metadata = metaFor(SLUG);

export default function Page() {
  return (
    <LegalPage
      slug={SLUG}
      lead="How we collect, use and protect your personal information when you ask for a quote, book a move or use our website."
      sections={[
        ["Who we are", <p key="a">{site.legalName} is the data controller for personal information collected through this website and when you book with {site.name}. You can contact us about privacy at {site.email}.</p>],
        [
          "What we collect",
          <ul key="b" className="tick-list">
            <li>Contact details: your name, phone number and email address.</li>
            <li>Move details: addresses or postcodes, dates, access notes and the items you are moving or storing.</li>
            <li>Photos or videos you send us, for example during a video survey.</li>
            <li>Payment and invoice records for bookings.</li>
            <li>Website data: pages visited and how you use the site, only if you accept analytics cookies.</li>
          </ul>,
        ],
        [
          "How we use it",
          <ul key="c" className="tick-list">
            <li>To give you a quote and reply to your questions (our legitimate interest, or steps before a contract).</li>
            <li>To plan and carry out your move or storage (to perform our contract with you).</li>
            <li>To keep accounts and records the law requires (legal obligation).</li>
            <li>To improve our website, only with your consent for analytics cookies.</li>
          </ul>,
        ],
        ["Who we share it with", <p key="d">We share only what is needed with people who help us deliver your move: our crews, any storage facility we use, your building manager if you ask us to book a lift, the council for a parking suspension, and our IT, booking and payment providers. We never sell your data.</p>],
        ["How long we keep it", <p key="e">Quote requests that do not become bookings are deleted after 12 months. Booking and invoice records are kept for six years for tax and insurance reasons.</p>],
        [
          "Your rights",
          <p key="f">
            You can ask to see, correct or delete your information, object to how we use it, or ask us to stop contacting you. Email {site.email}. If you are unhappy with our answer you can complain to the{" "}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">
              Information Commissioner&apos;s Office
            </a>
            .
          </p>,
        ],
        [
          "Cookies",
          <p key="g">
            See our <Link href="/cookie-policy">cookie policy</Link>.
          </p>,
        ],
      ]}
    />
  );
}
