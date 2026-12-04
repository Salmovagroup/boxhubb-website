import fs from "node:fs";
import path from "node:path";
import { writtenBlogs, type BlogPost } from "@/lib/content";
import type { ImageKey } from "@/lib/images";

/**
 * Blog articles live in content/posts/<slug>.md, one file per post in the Blogs tab of the project sheet.
 * Header lines (key: value) come first, then a line with ===, then the article body.
 * The body uses "## " for H2 sections and the Rich formatter for everything else.
 * A section called "Frequently asked questions" holds "Q: " and "A: " lines and becomes FAQPage schema.
 */
export type Post = BlogPost & {
  img: ImageKey;
  published: string;
  modified: string;
  lead: string;
  sections: { h2: string; body: string }[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  related: string[];
  readMins: number;
};

const DIR = path.join(process.cwd(), "content", "posts");

function load(plan: BlogPost): Post | null {
  const file = path.join(DIR, `${plan.slug.replace(/^\/blog\//, "")}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8").replace(/\r/g, "");
  const [head, ...rest] = raw.split(/\n===\n/);
  const body = rest.join("\n===\n");
  const meta: Record<string, string[]> = {};
  for (const line of head.split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) (meta[m[1]] ??= []).push(m[2].trim());
  }
  const sections: { h2: string; body: string }[] = [];
  const faqs: { q: string; a: string }[] = [];
  for (const chunk of body.split(/^## /m).slice(1)) {
    const nl = chunk.indexOf("\n");
    const h2 = chunk.slice(0, nl).trim();
    const text = chunk.slice(nl + 1).trim();
    if (/^frequently asked questions$/i.test(h2)) {
      let q = "";
      for (const line of text.split("\n")) {
        if (line.startsWith("Q: ")) q = line.slice(3).trim();
        else if (line.startsWith("A: ") && q) {
          faqs.push({ q, a: line.slice(3).trim() });
          q = "";
        }
      }
    } else sections.push({ h2, body: text });
  }
  const words = (meta.lead?.[0] ?? "").split(/\s+/).length + body.split(/\s+/).length;
  return {
    ...plan,
    img: (meta.img?.[0] as ImageKey) ?? "packing",
    published: meta.date?.[0] ?? "2026-12-04",
    modified: meta.updated?.[0] ?? meta.date?.[0] ?? "2026-12-04",
    lead: meta.lead?.[0] ?? plan.description,
    sections,
    faqs,
    sources: (meta.source ?? []).map((s) => {
      const [label, url] = s.split("|").map((x) => x.trim());
      return { label, url };
    }),
    related: (meta.related?.[0] ?? "").split(/\s+/).filter(Boolean),
    readMins: Math.max(3, Math.round(words / 220)),
  };
}

let cache: Post[] | null = null;
/** Every blog post that has been written, in sheet order. */
export function posts(): Post[] {
  if (!cache) cache = writtenBlogs().map(load).filter((p): p is Post => !!p);
  return cache;
}
export const findPost = (slug: string) => posts().find((p) => p.slug === slug);
