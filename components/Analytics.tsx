"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

const KEY = "bx_cookie_consent";

/** GA4 only loads after the visitor accepts analytics cookies (UK GDPR and PECR). */
export function Analytics({ id }: { id?: string }) {
  const [consent, setConsent] = useState<"yes" | "no" | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v === "yes" || v === "no") setConsent(v);
    } catch {}
    setReady(true);
  }, []);

  const choose = (v: "yes" | "no") => {
    setConsent(v);
    try {
      localStorage.setItem(KEY, v);
    } catch {}
  };

  if (!id) return null;

  return (
    <>
      {consent === "yes" ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}</Script>
        </>
      ) : null}
      {ready && consent === null ? (
        <div className="cookie-bar" role="dialog" aria-label="Cookie choices">
          <p>
            We use analytics cookies to understand how people use our site. You can accept or decline them. Read our <Link href="/cookie-policy">cookie policy</Link>.
          </p>
          <div>
            <button type="button" className="btn btn-sm btn-line" onClick={() => choose("no")}>
              Decline
            </button>
            <button type="button" className="btn btn-sm btn-lime" onClick={() => choose("yes")}>
              Accept
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
