import Link from "next/link";
import { CoreContent } from "@/components/pages/core";
import { Icon } from "@/components/ui";
import { metaFor } from "@/lib/meta";

const SLUG = "/removal-prices-london";
export const metadata = metaFor(SLUG, { img: "van" });

const BANDS: [string, string, string][] = [
  ["Studio or one bed flat", "£295 to £507", "2 movers, Luton van, half a day"],
  ["Two bed flat or house", "£705 to £1,269", "2 to 3 movers, most of a day"],
  ["Three bed house", "£1,179 to £2,179", "3 to 4 movers, a full day"],
  ["Four or five bed house", "£1,650 to £3,454", "4 to 6 movers, often two vans or two days"],
];

export default function Page() {
  return (
    <CoreContent
      slug={SLUG}
      img="van"
      lead="Most London house moves cost between about £735 and £1,306, according to Compare My Move's 2026 data. Here is what a move costs by home size, what changes the price and how to get an exact fixed quote."
      faqs={{ min: 6, max: 10 }}
      quote="move"
      sources={[
        { label: "Compare My Move: removal cost data", url: "https://www.comparemymove.com/" },
        { label: "Transport for London: Congestion Charge", url: "https://tfl.gov.uk/modes/driving/congestion-charge" },
      ]}
      own={{
        "Average removal prices by home size": (
          <>
            <p>Typical London prices in 2026, based on Compare My Move market data. Your Boxhubb price is a fixed quote after a free survey or a short call.</p>
            <div className="cmp" role="table" aria-label="Typical London removal prices by home size" style={{ marginTop: 16 }}>
              <div className="cmp-r cmp-h" role="row">
                <span role="columnheader">Home size</span>
                <span role="columnheader">Typical price</span>
                <span role="columnheader">Usual crew and time</span>
              </div>
              {BANDS.map(([a, b, c]) => (
                <div className="cmp-r" role="row" key={a}>
                  <span role="cell">{a}</span>
                  <span role="cell" style={{ fontWeight: 800 }}>{b}</span>
                  <span role="cell">{c}</span>
                </div>
              ))}
            </div>
          </>
        ),
        "Man and van hourly rates": (
          <p>
            Man and van jobs in London are usually charged by the hour with a minimum booking, and the rate goes up with a second mover or a bigger van. For small moves we can also give a fixed price, so you know the total before we start. See our <Link href="/man-and-van-london">man and van service</Link>.
          </p>
        ),
        "Office move costs": (
          <p>
            Office moves are priced on the number of desks, IT and furniture, the floors and lifts at both buildings and when the move happens. Moving over a weekend or in the evening avoids downtime and is often worth it for your team. We price every <Link href="/office-removals-london">office removal</Link> after a short survey.
          </p>
        ),
        "What affects the price": (
          <ul className="tick-list">
            <li>How much you are moving, which sets the van size and crew.</li>
            <li>Stairs, lifts and how far the van can park from your door.</li>
            <li>The distance between your old and new homes.</li>
            <li>The day and time: Fridays, month ends and summer weekends are busiest.</li>
            <li>Extras such as packing, dismantling, storage or a parking suspension.</li>
            <li>Road charges such as the Congestion Charge and ULEZ, which we include in your fixed price.</li>
          </ul>
        ),
        "Packing and storage costs": (
          <p>
            Packing is priced on the size of your home and whether you want fragile items packed or everything. Boxes and materials can be bought on their own. Storage is priced by the space your belongings take up and how long you need it. See <Link href="/packing-services-london">packing services</Link> and <Link href="/storage-during-your-move">storage during your move</Link>.
          </p>
        ),
        "Ways to save money": (
          <ul className="tick-list">
            <li>Move midweek and avoid month ends if your dates allow.</li>
            <li>Declutter before you get a quote, so you only pay to move what you keep.</li>
            <li>Pack the easy rooms yourself and leave the fragile items to us.</li>
            <li>Give accurate access details, so the price does not change on the day.</li>
            <li>For small loads, consider a <Link href="/man-and-van-london">man and van</Link> or a <Link href="/small-removals-london">small removal</Link>.</li>
          </ul>
        ),
        "Get an exact price": (
          <>
            <p>The quickest way to an exact price is a free video survey or our online quote form. We reply with one fixed price in around 10 minutes.</p>
            <div className="row" style={{ marginTop: 16 }}>
              <Link className="btn btn-lime shine" href="/get-a-quote">
                <Icon name="quote" />
                Get my fixed price
              </Link>
              <Link className="btn btn-line" href="/video-survey">
                <Icon name="video" />
                Book a video survey
              </Link>
            </div>
          </>
        ),
      }}
    />
  );
}
