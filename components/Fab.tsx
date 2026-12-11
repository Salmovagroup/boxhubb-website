"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Icon } from "@/components/ui";
import { site } from "@/lib/site";
import { attribution } from "@/lib/attribution";

/** WhatsApp logo (glyph only), used on the floating WhatsApp button. */
function WaLogo() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.39 9.39 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42a9.36 9.36 0 0 1 6.66 2.76 9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.42-9.43 9.42m8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.71 5.84.71 12.1c0 2 .52 3.95 1.52 5.67L.61 23.25l5.61-1.47a11.3 11.3 0 0 0 5.82 1.48h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

/** Floating WhatsApp, call and quote buttons, and the mobile quick bar. */
export function Fab() {
  useEffect(() => {
    attribution(); // note the landing page and source of this visit for the CRM
  }, []);

  const wa = `${site.whatsapp.href}?text=${encodeURIComponent("Hello Boxhubb, I would like a quote please.")}`;

  return (
    <>
      <div className="dock">
        <a className="dock-m dock-wa" href={wa} target="_blank" rel="noopener" aria-label="Message us on WhatsApp" title={`WhatsApp ${site.whatsapp.display}`}>
          <WaLogo />
        </a>
        <a className="dock-m" href={site.phone.href} aria-label="Call us" title={`Call ${site.phone.display}`}>
          <Icon name="phone" className="ring" />
        </a>
        <Link className="fab" href="/get-a-quote" aria-label="Get a free quote">
          <span className="ic">
            <Icon name="quote" />
          </span>
          <span>
            <b>Get a Free Quote</b>
            <small>Replies in 15 mins</small>
          </span>
        </Link>
      </div>

      <nav className="mbar" aria-label="Quick contact">
        <a href={site.phone.href}>
          <Icon name="phone" className="ring" />
          Call
        </a>
        <a href={wa} target="_blank" rel="noopener">
          <WaLogo />
          WhatsApp
        </a>
        <Link className="mq-q shine" href="/get-a-quote">
          <Icon name="quote" />
          Free Quote
        </Link>
      </nav>
    </>
  );
}
