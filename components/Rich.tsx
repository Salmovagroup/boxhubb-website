import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { pathExists } from "@/lib/content";

/**
 * Tiny formatter for page copy: paragraphs (blank line), "### " sub headings, "- " bullet lists, "1. " numbered steps,
 * [label](url) links and **bold**. Internal links are only rendered if the page really exists.
 */
function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const [label, href] = [m[1], m[2]];
      if (href.startsWith("/")) {
        if (pathExists(href)) out.push(<Link key={`${keyBase}-${i++}`} href={href}>{label}</Link>);
        else {
          if (process.env.NODE_ENV !== "production" || process.env.CHECK_LINKS) console.warn(`[links] missing internal page ${href}`);
          out.push(label);
        }
      } else {
        out.push(
          <a key={`${keyBase}-${i++}`} href={href} target="_blank" rel="noopener">
            {label}
          </a>,
        );
      }
    } else if (m[3]) out.push(<strong key={`${keyBase}-${i++}`}>{m[3]}</strong>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Rich({ text }: { text: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((b, bi) => {
        const lines = b.split("\n").map((l) => l.trim()).filter(Boolean);
        if (lines.every((l) => l.startsWith("- ")))
          return (
            <ul key={bi} className="tick-list">
              {lines.map((l, li) => (
                <li key={li}>{inline(l.slice(2), `${bi}-${li}`)}</li>
              ))}
            </ul>
          );
        if (lines.every((l) => /^\d+\.\s/.test(l)))
          return (
            <ol key={bi} className="steps-list">
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\d+\.\s/, ""), `${bi}-${li}`)}</li>
              ))}
            </ol>
          );
        return (
          <Fragment key={bi}>
            {lines.map((l, li) =>
              l.startsWith("### ") ? <h3 key={li}>{inline(l.slice(4), `${bi}-${li}`)}</h3> : <p key={li}>{inline(l, `${bi}-${li}`)}</p>,
            )}
          </Fragment>
        );
      })}
    </>
  );
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
