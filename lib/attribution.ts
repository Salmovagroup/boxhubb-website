/**
 * Remembers where this visit came from (landing page, referrer, UTM tags, Google or Facebook click ids)
 * so every enquiry reaches the CRM with its source. Kept in memory only for this visit: nothing is stored
 * on the visitor's device, so no cookie consent is needed.
 */
let first: Record<string, string> | null = null;

export function attribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  if (!first) {
    const u = new URL(window.location.href);
    first = { landing: u.pathname };
    let ref = "";
    try {
      ref = document.referrer && new URL(document.referrer).host !== u.host ? document.referrer : "";
    } catch {}
    if (ref) first.referrer = ref.slice(0, 300);
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "gclid", "gbraid", "wbraid", "fbclid", "msclkid"]) {
      const v = u.searchParams.get(k);
      if (v) first[k] = v.slice(0, 200);
    }
  }
  return first;
}
