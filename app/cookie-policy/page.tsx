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
        ["Analytics cookies", <p key="b">If you click Accept on the cookie banner, we load Google Analytics 4 to understand which pages are useful and how people find us. Google Analytics sets cookies whose names start with _ga. They are not loaded if you decline.</p>],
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
