import type { ReactNode } from "react";
import { Rich } from "@/components/Rich";
import type { Section } from "@/components/templates";
import type { PlanPage } from "@/lib/content";

export type Shared = {
  areas?: ReactNode;
  why?: ReactNode;
  faqs?: ReactNode;
  quote?: ReactNode;
  pricing?: ReactNode;
};

const SHARED: [keyof Shared, RegExp][] = [
  ["faqs", /^(faqs?\b|frequently asked|questions)/i],
  ["quote", /(get (your|a) (free )?quote|get an exact price|talk to our team|book (a|your))/i],
  ["why", /^why (choose|londoners|.* choose)/i],
  ["areas", /^areas (we|and postcodes)/i],
  ["pricing", /(price|cost)/i],
];

/**
 * Turns the sheet's H2 outline into page sections. Each H2 uses the page's own copy when there is one,
 * otherwise the matching shared block (areas, why us, FAQs, quote, prices). H2s with nothing real to say
 * (for example "Case study" before Boxhubb sends one) are left out rather than filled with padding.
 */
export function buildSections(page: PlanPage, own: Record<string, ReactNode | string | undefined>, shared: Shared): Section[] {
  const used = new Set<string>();
  const out: Section[] = [];
  for (const h2 of page.h2) {
    const key = Object.keys(own).find((k) => k === h2) ?? Object.keys(own).find((k) => h2.toLowerCase().startsWith(k.toLowerCase()));
    if (key && own[key]) {
      used.add(key);
      const v = own[key];
      out.push({ h2, body: typeof v === "string" ? <Rich text={v} /> : v });
      continue;
    }
    const s = SHARED.find(([, re]) => re.test(h2));
    if (s && shared[s[0]]) out.push({ h2, body: shared[s[0]] });
  }
  // Copy written for H2s that the sheet later renamed still gets shown, before the FAQs.
  const extra = Object.entries(own).filter(([k, v]) => v && !used.has(k));
  if (extra.length) {
    const i = out.findIndex((s) => /faq|question|quote/i.test(s.h2));
    out.splice(i < 0 ? out.length : i, 0, ...extra.map(([h2, v]) => ({ h2, body: typeof v === "string" ? <Rich text={v} /> : v })));
  }
  return out;
}
