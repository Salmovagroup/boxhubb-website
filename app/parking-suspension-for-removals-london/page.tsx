import Link from "next/link";
import { CoreContent } from "@/components/pages/core";
import { areas } from "@/content/areas";
import { metaFor } from "@/lib/meta";

const SLUG = "/parking-suspension-for-removals-london";
export const metadata = metaFor(SLUG, { img: "van" });

export default function Page() {
  const councils = Array.from(new Map(areas.map((a) => [a.council.url, a.council])).values()).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <CoreContent
      slug={SLUG}
      img="van"
      lead="A parking suspension reserves the space outside your home for the removal van. Here is when you need one, how to apply in each London borough, and how we can arrange it for you."
      faqs={{ fallbackCategories: ["London parking and access"], min: 5, max: 7 }}
      sources={[
        { label: "Transport for London: Red routes", url: "https://tfl.gov.uk/modes/driving/red-routes" },
        { label: "GOV.UK: Find your local council", url: "https://www.gov.uk/find-local-council" },
      ]}
      own={{
        "Why you need a parking suspension": (
          <>
            <p>
              Most London streets are in controlled parking zones, and a removal van is too big for a normal bay. Without a suspension, the van may have to park far from your door, which means longer carries, a longer and more expensive move, and a risk of parking tickets.
            </p>
            <p>A suspension is usually worth it when there is no driveway, the street has residents only bays, or the building has no loading bay.</p>
          </>
        ),
        "How to apply": (
          <ol className="steps-list">
            <li>Find your council&apos;s parking suspension page from the list below.</li>
            <li>Give the street, the bay numbers or a description, the dates and times, and the vehicle details.</li>
            <li>Pay the fee. Some councils charge per bay per day, plus an admin fee.</li>
            <li>The council puts up signs before the move. Keep the confirmation in case of any problems on the day.</li>
          </ol>
        ),
        "Costs and notice by borough": (
          <>
            <p>
              Every borough sets its own fees and notice periods, and many ask for at least 10 working days. Check your council&apos;s website for the current price before you book:
            </p>
            <ul className="tick-list" style={{ columns: 2, display: "block" }}>
              {councils.map((c) => (
                <li key={c.url} style={{ breakInside: "avoid", marginBottom: 6 }}>
                  <a href={c.url} target="_blank" rel="noopener">
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ),
        "Red routes and loading rules": (
          <p>
            Red routes are main roads run by Transport for London where stopping is restricted. Loading is usually only allowed in marked bays at set times, and a van stopped in the wrong place can be fined. We check red routes when we quote and plan the arrival time around loading windows, or load from a side street.
          </p>
        ),
        "Let us arrange it for you": (
          <p>
            Tell us your address when you <Link href="/get-a-quote">ask for a quote</Link> and we will check the street. If a suspension is needed, we can apply to the council for you and show the council fee as a separate line on your quote, so you see exactly what you are paying.
          </p>
        ),
      }}
    />
  );
}
