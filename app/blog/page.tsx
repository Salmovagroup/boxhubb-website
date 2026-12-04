import Image from "next/image";
import Link from "next/link";
import { HubPage, type HubSection } from "@/components/pages/hub";
import { BLOG_POSTS_LIVE, writtenBlogs } from "@/lib/content";
import { images, type ImageKey } from "@/lib/images";
import { metaFor } from "@/lib/meta";
import { findPost } from "@/lib/posts";

const SLUG = "/blog";
// The hub stays out of search until the articles are published (second pull request).
export const metadata = metaFor(SLUG, { img: "packing", noindex: !BLOG_POSTS_LIVE });

const GUIDES: { href: string; title: string; text: string; img: ImageKey; cat: string }[] = [
  { href: "/moving-checklist", title: "The complete moving house checklist", text: "A week by week plan from eight weeks out to your first night in the new home.", img: "packing", cat: "Planning" },
  { href: "/removal-prices-london", title: "How much do removals cost in London?", text: "Typical prices by home size, what changes the price and how to save.", img: "van", cat: "Costs" },
  { href: "/parking-suspension-for-removals-london", title: "Parking suspensions for London moves", text: "When you need one, how to apply in each borough and red route rules.", img: "sofa", cat: "London guides" },
  { href: "/video-survey", title: "How a free video survey works", text: "Get an exact, fixed price from a 15 minute call on your phone.", img: "family", cat: "Planning" },
  { href: "/insurance-and-guarantees", title: "Removal insurance explained", text: "What goods in transit and public liability cover mean for your move.", img: "hallway", cat: "Planning" },
  { href: "/storage-during-your-move", title: "Storage between two moves", text: "What to do when completion dates do not line up.", img: "unit", cat: "Storage" },
];

const SECTIONS: [string, string[]][] = [
  ["Luggage storage guides", ["Luggage"]],
  ["Storage guides", ["Storage"]],
  ["Planning your move", ["Planning", "Renters", "Specialist"]],
  ["Packing guides", ["Packing"]],
  ["Cost guides", ["Costs"]],
  ["London area guides", ["Area guides", "London guides"]],
  ["Long distance moves", ["Long distance"]],
  ["Business moving guides", ["Business moves"]],
  ["Student guides", ["Students"]],
];

const card = (g: { href: string; title: string; text: string; img: ImageKey; cat: string }) => (
  <Link key={g.href} className="blog-card rv" href={g.href}>
    <span className="pic">
      <Image src={images[g.img].src} alt="" width={1200} height={900} sizes="(max-width: 700px) 100vw, 400px" />
    </span>
    <span className="body">
      <span className="cat">{g.cat}</span>
      <h3>{g.title}</h3>
      <p>{g.text}</p>
    </span>
  </Link>
);

const CAT_IMG: Record<string, ImageKey> = { Packing: "packing", Costs: "van", "Area guides": "handshake", "London guides": "suitcases", "Business moves": "office", Storage: "unit", Planning: "family", Renters: "hallway", Specialist: "seniors", "Long distance": "van", Students: "suitcases", Luggage: "suitcases" };

export default function Page() {
  const sections: HubSection[] = [{ h2: "Latest guides", eyebrow: "Read now", body: <div className="blog-cards">{GUIDES.map(card)}</div> }];
  if (BLOG_POSTS_LIVE)
    for (const [h2, cats] of SECTIONS) {
      const posts = writtenBlogs().filter((b) => cats.includes(b.category));
      if (posts.length)
        sections.push({
          h2,
          body: <div className="blog-cards">{posts.map((b) => card({ href: b.slug, title: b.title, text: b.description, img: findPost(b.slug)?.img ?? CAT_IMG[b.category] ?? "packing", cat: b.category }))}</div>,
        });
    }
  return (
    <HubPage
      slug={SLUG}
      img="packing"
      title={
        <>
          Moving tips and <mark>London guides</mark>
        </>
      }
      lead="Practical advice from our team on luggage storage, travelling light, moving, packing and settling into a new part of London."
      sections={sections}
      items={GUIDES.map((g) => ({ name: g.title, path: g.href }))}
      faqs={{ max: 0 }}
    />
  );
}
