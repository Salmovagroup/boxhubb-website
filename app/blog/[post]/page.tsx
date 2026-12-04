import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, FaqList, LinkGrid, PageHero, SideQuote } from "@/components/blocks";
import { Rich, slugify } from "@/components/Rich";
import { Sources } from "@/components/templates";
import { JsonLd } from "@/components/ui";
import { labelFor, pathExists } from "@/lib/content";
import { images } from "@/lib/images";
import { metaFor } from "@/lib/meta";
import { findPost, posts } from "@/lib/posts";
import { articleSchema, faqSchema } from "@/lib/schema";

type Props = { params: Promise<{ post: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return posts().map((p) => ({ post: p.slug.replace(/^\/blog\//, "") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findPost(`/blog/${(await params).post}`);
  if (!p) return {};
  const m = metaFor(p.slug, { img: p.img });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.published, modifiedTime: p.modified } };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function Page({ params }: Props) {
  const p = findPost(`/blog/${(await params).post}`);
  if (!p) notFound();
  const all = posts();
  const more = all.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const services = Array.from(new Set([...p.related, ...p.links])).filter((l) => l !== "/get-a-quote" && !l.startsWith("/blog/") && pathExists(l)).slice(0, 6);
  const schema = [
    articleSchema({ title: p.title, description: p.description, path: p.slug, image: images[p.img].src, published: p.published, modified: p.modified }),
    faqSchema(p.faqs),
  ].filter(Boolean) as object[];
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        crumbs={[
          { name: "Blog", href: "/blog" },
          { name: p.title, href: p.slug },
        ]}
        title={p.title}
        lead={p.lead}
        img={p.img}
        badges={false}
      >
        <p className="post-meta">
          {p.category} · {p.readMins} minute read · Updated {fmt(p.modified)}
        </p>
      </PageHero>
      <section className="sec">
        <div className="wrap content-grid">
          <article className="prose">
            {p.sections.map((s) => (
              <section key={s.h2} aria-labelledby={slugify(s.h2)}>
                <h2 id={slugify(s.h2)}>{s.h2}</h2>
                <Rich text={s.body} />
              </section>
            ))}
            {p.faqs.length ? (
              <section aria-labelledby="faqs">
                <h2 id="faqs">Frequently asked questions</h2>
                <FaqList items={p.faqs} schema={false} />
              </section>
            ) : null}
            {services.length ? (
              <section aria-labelledby="services">
                <h2 id="services">How Boxhubb can help</h2>
                <LinkGrid links={services} />
              </section>
            ) : null}
            {more.length ? (
              <section aria-labelledby="more">
                <h2 id="more">More {p.category.toLowerCase()} guides</h2>
                <ul className="tick-list">
                  {more.map((m) => (
                    <li key={m.slug}>
                      <Link href={m.slug}>{labelFor(m.slug)}</Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            <Sources sources={p.sources} />
          </article>
          <aside>
            {p.sections.length > 3 ? (
              <nav className="side-card toc" aria-label="On this page">
                <h3>On this page</h3>
                <ol>
                  {p.sections.map((s) => (
                    <li key={s.h2}>
                      <a href={`#${slugify(s.h2)}`}>{s.h2}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            ) : null}
            <SideQuote />
          </aside>
        </div>
      </section>
      <CtaBand img={p.img === "van" ? "sofa" : "van"} />
    </>
  );
}
