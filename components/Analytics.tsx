"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "bx_cookie_consent";
const ALL = { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" };

/**
 * Cookie choice bar. The Google tag itself is in app/layout.tsx with Consent Mode v2 (denied by default),
 * so accepting here grants storage for Google Analytics and Google Ads measurement (UK GDPR and PECR).
 */
export function Analytics() {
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
    if (v === "yes") {
      try {
        (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("consent", "update", ALL);
      } catch {}
    }
  };

  if (!ready || consent !== null) return null;
  return (
    <div className="cookie-bar" role="dialog" aria-label="Cookie choices">
      <p>
        We use cookies to understand how people use our site and to measure our Google ads. You can accept or decline them. Read our <Link href="/cookie-policy">cookie policy</Link>.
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
  );
}
