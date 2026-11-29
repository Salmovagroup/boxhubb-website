// Checks the built site (run after `next build`): unique titles and descriptions, one H1, schema on every page,
// no broken internal links and no en or em dashes in page text. Exits with code 1 if anything fails.
import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), ".next/server/app");
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (f.endsWith(".html") && !/_not-found|_global-error/.test(p)) files.push(p);
  }
})(root);

const routeOf = (f) => {
  const r = "/" + path.relative(root, f).replace(/\\/g, "/").replace(/\.html$/, "");
  return r === "/index" ? "/" : r;
};
const routes = new Set(files.map(routeOf));
const pub = path.join(process.cwd(), "public");
const problems = [];
const titles = new Map();
const descs = new Map();
const pick = (html, re) => (html.match(re) || [])[1];
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');

for (const f of files) {
  const r = routeOf(f);
  const html = fs.readFileSync(f, "utf8");
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const title = decode(pick(html, /<title>([^<]*)<\/title>/) || "");
  const desc = decode(pick(html, /<meta name="description" content="([^"]*)"/) || "");
  if (!title) problems.push(`${r}: no <title>`);
  if (!desc) problems.push(`${r}: no meta description`);
  if (title) titles.set(title, [...(titles.get(title) || []), r]);
  if (desc) descs.set(desc, [...(descs.get(desc) || []), r]);
  const h1s = html.match(/<h1[\s>]/g) || [];
  if (h1s.length !== 1) problems.push(`${r}: ${h1s.length} H1 tags`);
  if (!/application\/ld\+json/.test(html)) problems.push(`${r}: no JSON-LD schema`);
  if (!/<link rel="canonical"/.test(html) && !noindex) problems.push(`${r}: no canonical`);
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "");
  const text = body.replace(/<[^>]+>/g, " ");
  const dash = text.match(/.{0,40}[–—].{0,40}/);
  if (dash) problems.push(`${r}: en or em dash in text: "${dash[0].trim()}"`);
  for (const m of body.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1].replace(/\/$/, "") || "/";
    if (href.startsWith("/_next") || href.startsWith("/api")) continue;
    if (routes.has(href) || fs.existsSync(path.join(pub, href))) continue;
    if (/\.(png|jpg|webp|svg|ico|xml|txt)$/.test(href)) continue;
    problems.push(`${r}: broken link to ${href}`);
  }
}
for (const [t, rs] of titles) if (rs.length > 1) problems.push(`Duplicate title "${t}" on ${rs.join(", ")}`);
for (const [d, rs] of descs) if (rs.length > 1) problems.push(`Duplicate description on ${rs.join(", ")}`);

const uniq = [...new Set(problems)];
console.log(`Checked ${files.length} pages.`);
if (uniq.length) {
  console.log(uniq.slice(0, 80).join("\n"));
  if (uniq.length > 80) console.log(`...and ${uniq.length - 80} more`);
  process.exit(1);
}
console.log("All checks passed.");
