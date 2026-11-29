import Link from "next/link";
import { CoreContent } from "@/components/pages/core";
import { regions } from "@/content/areas";
import { metaFor } from "@/lib/meta";
import { site } from "@/lib/site";

const SLUG = "/reviews";
// No verified reviews are linked yet, so this page stays out of search until real Google reviews are connected.
export const metadata = metaFor(SLUG, { img: "suitcases", noindex: true });

export default function Page() {
  return (
    <CoreContent
      slug={SLUG}
      img="suitcases"
      lead={`What London movers say about ${site.name}. We only show real reviews from verified customers, never written ones.`}
      own={{
        "Google reviews": (
          <p>
            Our Google reviews will appear here once our Google Business Profile is linked to this page. In the meantime, ask us for references from recent customers in your area.
          </p>
        ),
        "Recent moves by area": (
          <p>
            We move people every week across{" "}
            {regions.map((r, i) => (
              <span key={r.slug}>
                {i ? (i === regions.length - 1 ? " and " : ", ") : ""}
                <Link href={`/areas/${r.slug}`}>{r.name}</Link>
              </span>
            ))}
            . Find your area to see the local knowledge our crews bring to each move.
          </p>
        ),
        "Leave a review": (
          <p>
            Moved with us recently? We would love to hear how it went. Send your feedback to <a href={`mailto:${site.email}?subject=My Boxhubb move`}>{site.email}</a> or by WhatsApp, and we will send you a link to leave a public review.
          </p>
        ),
      }}
    />
  );
}
