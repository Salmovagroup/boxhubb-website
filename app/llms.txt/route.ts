export const dynamic = "force-static";
import { allPaths, pages, writtenBlogs, type PlanPage } from "@/lib/content";
import { NOINDEX } from "@/lib/noindex";
import { absoluteUrl, site } from "@/lib/site";

/**
 * /llms.txt: a Markdown map of the site for AI agents and large language models (https://llmstxt.org).
 * Built from the same page plan as the sitemap, so it only lists live, indexable pages.
 */
export function GET() {
  const live = new Set(allPaths().filter((p) => !NOINDEX.has(p)));
  const line = (url: string, title: string, desc: string) => `- [${title}](${absoluteUrl(url)}): ${desc}`;
  const group = (clusters: string[]) =>
    pages
      .filter((p: PlanPage) => clusters.includes(p.cluster) && live.has(p.slug))
      .map((p) => line(p.slug, p.h1 || p.title, p.description));
  const a = site.address;
  const out = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Luggage storage with collection and delivery is our main service: we collect bags from a hotel, home, office or station anywhere in London, store them securely and deliver them when and where the customer needs them, including Heathrow, Gatwick, Stansted, Luton and London City airports. We also do house and office removals, man and van, packing and storage.",
    "",
    `- Phone: ${site.phone.display} (${site.phone.e164})`,
    `- WhatsApp: ${site.whatsapp.href}`,
    `- Email: ${site.email}`,
    `- Address: ${a.street}, ${a.locality}, ${a.city} ${a.postcode}`,
    `- Support: ${site.hours}`,
    `- Get a quote: ${absoluteUrl("/get-a-quote")} (luggage: ${absoluteUrl("/get-a-quote?s=luggage")}). We reply within 15 minutes.`,
    "",
    "## Luggage storage",
    ...group(["Luggage"]),
    "",
    "## Storage",
    ...group(["Storage"]),
    "",
    "## Removals",
    ...group(["Residential services", "Commercial services"]),
    "",
    "## Long distance moves",
    ...group(["Long distance"]),
    "",
    "## Company and help",
    ...group(["Core", "Legal and utility"]),
    "",
    "## Guides",
    ...writtenBlogs()
      .filter((b) => live.has(b.slug))
      .map((b) => line(b.slug, b.title, b.description)),
    "",
    "## Optional",
    ...group(["Sectors", "Areas", "Area x service"]),
    "",
  ];
  return new Response(out.join("\n"), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
