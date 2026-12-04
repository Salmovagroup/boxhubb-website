import { CoreContent } from "@/components/pages/core";
import { Icon } from "@/components/ui";
import { metaFor } from "@/lib/meta";
import { site } from "@/lib/site";

const SLUG = "/video-survey";
export const metadata = metaFor(SLUG, { img: "family" });

export default function Page() {
  const wa = `${site.whatsapp.href}?text=${encodeURIComponent("Hi Boxhubb, I would like to book a free video survey for my move.")}`;
  return (
    <CoreContent
      slug={SLUG}
      img="family"
      lead="Show us your home on a short video call and get an exact, fixed price for your move. No home visit, no obligation, and it usually takes 15 to 30 minutes."
      faqs={{ fallbackTargets: ["/get-a-quote"], min: 3, max: 5 }}
      own={{
        "How a video survey works": (
          <ol className="steps-list">
            <li>Book a time that suits you, including evenings, by WhatsApp, phone or our quote form.</li>
            <li>We call you on WhatsApp video or Zoom at the agreed time.</li>
            <li>Walk us round each room on your phone, opening wardrobes and cupboards.</li>
            <li>We note large items, access and anything fragile, and send a fixed price shortly after.</li>
          </ol>
        ),
        "What we need to see": (
          <ul className="tick-list">
            <li>Every room, including the loft, garage, shed and any storage cupboards.</li>
            <li>Large furniture, especially sofas, wardrobes and beds, and anything that comes apart.</li>
            <li>Fragile or valuable items such as mirrors, artwork, glass and a piano.</li>
            <li>Stairs, the lift, the hallway and the street outside, so we can plan parking and carrying.</li>
          </ul>
        ),
        "Benefits over a home visit": (
          <ul className="tick-list">
            <li>Faster: you can have a price the same day.</li>
            <li>Easier: no waiting in for a surveyor, and you choose the time.</li>
            <li>Just as accurate: we see everything we would see in person and can ask you to zoom in.</li>
            <li>Fewer surprises: the price is based on what you really own, so it does not change on the day.</li>
          </ul>
        ),
        "Book a time slot": (
          <>
            <p>Send us a message with a couple of times that suit you and we will confirm your slot.</p>
            <div className="row" style={{ marginTop: 16 }}>
              <a className="btn btn-lime shine" href={wa} target="_blank" rel="noopener">
                <Icon name="chat" />
                Book on WhatsApp
              </a>
              <a className="btn btn-line" href={site.phone.href}>
                <Icon name="phone" />
                Call {site.phone.display}
              </a>
            </div>
          </>
        ),
      }}
    />
  );
}
