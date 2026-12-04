import fs from "node:fs";
import path from "node:path";
import pagesRaw from "@/content/pages.json";
import blogsRaw from "@/content/blogs.json";
import faqsRaw from "@/content/faqs.json";

/**
 * Content comes from the "Boxhubb London Website Project Sheet" (tabs Pages, Blogs, FAQs).
 * The JSON files in /content are a straight export of those tabs. Re-export them when the sheet changes.
 */

export type PlanPage = {
  slug: string;
  cluster: string;
  type: string;
  menu: string;
  keyword: string;
  secondary: string[];
  intent: string;
  priority: string;
  title: string;
  description: string;
  h1: string;
  h2: string[];
  links: string[];
  schema: string;
  notes: string;
};

export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  keyword: string;
  secondary: string[];
  intent: string;
  metaTitle: string;
  description: string;
  h2: string[];
  links: string[];
  schema: string;
  words: number;
};

export type Faq = {
  id: number;
  category: string;
  q: string;
  a: string;
  target: string;
  needsConfirm: boolean;
  confirmNote: string;
  source: string;
};

const split = (s: string, sep = ";") =>
  (s || "")
    .split(sep)
    .map((x) => x.trim())
    .filter(Boolean);

type Row = Record<string, string>;

export const pages: PlanPage[] = (pagesRaw as Row[]).map((r) => ({
  slug: r["URL slug"],
  cluster: r["Cluster"],
  type: r["Page type"],
  menu: r["Menu section"],
  keyword: r["Primary keyword"],
  secondary: split(r["Secondary keywords"]),
  intent: r["Search intent"],
  priority: r["Priority"],
  title: r["Meta title"],
  description: r["Meta description"],
  h1: r["H1"],
  h2: split(r["H2 outline"]),
  links: split(r["Internal links (to)"]).filter((l) => l.startsWith("/")),
  schema: r["Schema type"],
  notes: r["Content notes"],
}));

export const blogs: BlogPost[] = (blogsRaw as Row[]).map((r) => ({
  slug: r["URL slug"],
  category: r["Category"],
  title: r["Post title (H1)"],
  keyword: r["Primary keyword"],
  secondary: split(r["Secondary keywords"]),
  intent: r["Search intent"],
  metaTitle: r["Meta title"],
  description: r["Meta description"],
  h2: Array.from(new Set(split(r["H2 outline"]))),
  links: Array.from(new Set(split(r["Internal links (to money pages)"]).filter((l) => l.startsWith("/")))),
  schema: r["Schema type"],
  words: Number(r["Word count target"]) || 1200,
}));

/** Answers that still say "[Answer depends on ...]" are drafts waiting for Boxhubb and are never published. */
export const allFaqs: Faq[] = (faqsRaw as Row[]).map((r) => ({
  id: Number(r["No."]),
  category: r["Category"],
  q: r["Customer question"],
  a: r["Answer draft"],
  target: r["Target page"],
  needsConfirm: (r["Needs Boxhubb to confirm"] || "").startsWith("Yes"),
  confirmNote: (r["Needs Boxhubb to confirm"] || "").replace(/^Yes:?\s*/, ""),
  source: r["Source or basis"],
}));
export const faqs: Faq[] = allFaqs.filter((f) => !f.a.trim().startsWith("["));

const bySlug = new Map(pages.map((p) => [p.slug, p]));
const blogBySlug = new Map(blogs.map((b) => [b.slug, b]));

export function getPage(slug: string): PlanPage {
  const p = bySlug.get(slug);
  if (!p) throw new Error(`Page ${slug} is not in the page plan`);
  return p;
}
export const findPage = (slug: string) => bySlug.get(slug);
export const findBlog = (slug: string) => blogBySlug.get(slug);

/** Every internal URL that exists on the site, used to make sure we only ever link to real pages. */
export const BLOG_POSTS_LIVE = true; // articles live in content/posts/<slug>.md; only posts that have been written are published
/** Blog posts from the plan whose article file exists in content/posts. */
export const writtenBlogs = (): BlogPost[] => blogs.filter((b) => fs.existsSync(path.join(process.cwd(), "content", "posts", `${b.slug.replace(/^\/blog\//, "")}.md`)));
export function allPaths(): string[] {
  return [...pages.map((p) => p.slug), ...(BLOG_POSTS_LIVE ? writtenBlogs().map((b) => b.slug) : []), "/login"];
}
const pathSet = new Set<string>();
export function pathExists(path: string) {
  if (!pathSet.size) allPaths().forEach((p) => pathSet.add(p));
  return pathSet.has(path.split(/[?#]/)[0]);
}

export function faqsFor(slug: string, limit = 12): Faq[] {
  return faqs.filter((f) => f.target === slug).slice(0, limit);
}
export function faqsByCategory(cat: string) {
  return faqs.filter((f) => f.category === cat);
}

/** Readable label for a URL on the site, from the page plan's H1 or blog title. */
export function labelFor(path: string): string {
  const p = bySlug.get(path);
  if (p) return shortLabel(p);
  const b = blogBySlug.get(path);
  if (b) return b.title;
  return path;
}
export function shortLabel(p: PlanPage): string {
  if (p.slug === "/") return "Home";
  if (p.slug === "/get-a-quote") return "Get a free quote";
  if (p.slug === "/contact") return "Contact us";
  return p.h1.replace(/ \| .*/, "");
}

export const clusterPages = (cluster: string) => pages.filter((p) => p.cluster === cluster);
