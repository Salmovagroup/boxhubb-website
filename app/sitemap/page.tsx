import Link from "next/link";
import { LegalPage } from "@/components/pages/legal";
import { areas, regions } from "@/content/areas";
import { routes } from "@/content/routes";
import { sectors } from "@/content/sectors";
import { services } from "@/content/services";
import { storagePages } from "@/content/storage";
import { labelFor, pages, pathExists } from "@/lib/content";
import { metaFor } from "@/lib/meta";

const SLUG = "/sitemap";
export const metadata = metaFor(SLUG);

const list = (items: { href: string; label?: string }[]) => (
  <ul className="sitemap-cols">
    {items
      .filter((i) => pathExists(i.href))
      .map((i) => (
        <li key={i.href}>
          <Link href={i.href}>{i.label ?? labelFor(i.href)}</Link>
        </li>
      ))}
  </ul>
);

export default function Page() {
  const core = pages.filter((p) => p.type === "Core page").map((p) => ({ href: p.slug }));
  const regional = pages.filter((p) => /Regional/.test(p.type)).map((p) => ({ href: p.slug }));
  return (
    <LegalPage
      slug={SLUG}
      lead="Every page on the Boxhubb London website, in one place."
      sections={[
        ["Main pages", list(core)],
        ["Removal services", list(services.map((s) => ({ href: s.slug, label: s.name })))],
        ["Storage", list(storagePages.map((s) => ({ href: s.slug, label: s.name })))],
        ["Long distance routes", list([{ href: "/part-load-removals" }, { href: "/european-removals" }, ...routes.map((r) => ({ href: r.slug, label: `London to ${r.city}` }))])],
        ["London regions", list([...regions.map((r) => ({ href: `/areas/${r.slug}`, label: r.name })), ...regional])],
        ["London areas", list(areas.map((a) => ({ href: `/areas/${a.slug}`, label: a.name })))],
        ["Sectors", list(sectors.map((s) => ({ href: s.slug, label: s.name })))],
        ["Legal", list([{ href: "/privacy-policy" }, { href: "/terms-and-conditions" }, { href: "/cookie-policy" }])],
      ]}
    />
  );
}
