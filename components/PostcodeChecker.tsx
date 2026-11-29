"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui";

type A = { slug: string; name: string; postcodes: string[] };

const LONDON = /^(EC|WC|E|N|NW|SE|SW|W|BR|CR|DA|EN|HA|IG|KT|RM|SM|TW|UB)\d/;

/** Postcode checker for the areas hub: finds the matching area page, or confirms London and UK wide cover. */
export function PostcodeChecker({ areas }: { areas: A[] }) {
  const [v, setV] = useState("");
  const [res, setRes] = useState<null | { area?: A; london: boolean; out: string }>(null);
  const check = (e: React.FormEvent) => {
    e.preventDefault();
    const pc = v.toUpperCase().replace(/\s+/g, "");
    if (pc.length < 2) return;
    const out = pc.length > 4 ? pc.slice(0, -3) : pc;
    const area =
      areas.find((a) => a.postcodes.some((p) => p.replace(/\s+/g, "") === out)) ??
      areas.find((a) => a.postcodes.some((p) => out.startsWith(p.replace(/\s+/g, "")) || p.replace(/\s+/g, "").startsWith(out)));
    setRes({ area, london: LONDON.test(out), out });
  };
  return (
    <div className="q-card" style={{ maxWidth: 720 }}>
      <form onSubmit={check} className="row" style={{ alignItems: "end" }}>
        <label className="fld" style={{ flex: "1 1 240px" }}>
          Enter your postcode
          <input value={v} onChange={(e) => setV(e.target.value)} placeholder="e.g. SW11 or N1 9GU" autoComplete="postal-code" />
        </label>
        <button className="btn btn-lime shine" type="submit">
          <Icon name="search" />
          Check my area
        </button>
      </form>
      {res ? (
        <div className="callout info" role="status" style={{ marginTop: 18 }}>
          <Icon name="check" />
          <p>
            {res.area ? (
              <>
                Yes, we cover {res.out}. See our page for <Link href={`/areas/${res.area.slug}`}>removals in {res.area.name}</Link>, or <Link href="/get-a-quote">get a free quote</Link>.
              </>
            ) : res.london ? (
              <>
                Yes, we cover {res.out} and every other London postcode. <Link href="/get-a-quote">Get a free quote</Link> and we will reply in around 10 minutes.
              </>
            ) : (
              <>
                {res.out} is outside London, and we still move people there. See <Link href="/long-distance-removals">long distance removals</Link> or <Link href="/get-a-quote">get a free quote</Link>.
              </>
            )}
          </p>
        </div>
      ) : null}
    </div>
  );
}
