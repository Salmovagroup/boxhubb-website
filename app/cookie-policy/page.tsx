import { LegalPage } from "@/components/pages/legal";
import { metaFor } from "@/lib/meta";

const SLUG = "/cookie-policy";
export const metadata = metaFor(SLUG);

export default function Page() {
  return (
    <LegalPage
      slug={SLUG}
      lead="What cookies and similar storage this website uses, and how to change your choice."
      sections={[
        ["Strictly necessary storage", <p key="a">We store your cookie choice in your browser so we do not ask again, and we remember whether you have closed the chat prompt during your visit. These do not identify you and are needed for the site to work as you expect.</p>],
        ["Analytics and advertising cookies", <p key="b">We use the Google tag to understand which pages are useful and to measure whether our Google ads lead to enquiries, phone calls and WhatsApp messages. The tag runs in Google Consent Mode: until you click Accept it does not set or read analytics or advertising cookies and only sends Google basic signals without identifiers. If you click Accept, Google may set cookies whose names start with _ga, _gcl or similar to count visits and ad conversions. Nothing changes if you decline.</p>],
        ["Changing your choice", <p key="c">Clear the cookies and site data for this website in your browser settings and the banner will appear again on your next visit, so you can choose again.</p>],
        [
          "More information",
          <p key="d">
            The{" "}
            <a href="https://ico.org.uk/for-the-public/online/cookies/" target="_blank" rel="noopener">
              Information Commissioner&apos;s Office
            </a>{" "}
            explains cookies and your rights.
          </p>,
        ],
      ]}
    />
  );
}
