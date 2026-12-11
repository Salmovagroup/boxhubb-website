import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { Effects } from "@/components/Effects";
import { Fab } from "@/components/Fab";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/ui";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { ogImage } from "@/lib/images";
import { site } from "@/lib/site";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Luggage Storage London | Collection and Delivery | ${site.name}`, template: `%s` },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: { type: "website", siteName: site.name, locale: "en_GB", images: [{ url: ogImage.src, width: ogImage.width, height: ogImage.height }] },
  twitter: { card: "summary_large_image" },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#013726",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/** Google tag for Boxhubb's Google Ads account (837-721-9703), plus optional GA4. */
const TAG = "GTM-TVL586DG";
const GA = process.env.NEXT_PUBLIC_GA_ID;
const ADS = "AW-18627287898";

/**
 * Runs before anything else on every page. Google Consent Mode v2: storage stays denied until the visitor
 * accepts cookies (UK GDPR and PECR), then the Analytics component grants it. Phone and WhatsApp link clicks
 * are sent to Google Ads as conversions.
 */
const GTAG_INIT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{if(localStorage.getItem('bx_cookie_consent')==='yes')gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}catch(e){}
gtag('js',new Date());gtag('config','${TAG}');gtag('config','${ADS}');${GA ? `gtag('config','${GA}');` : ""}
document.addEventListener('click',function(e){var l=e.target.closest?e.target.closest('a'):null;if(!l||typeof gtag!=='function')return;var h=(l.getAttribute('href')||'').toLowerCase();
if(h.indexOf('tel:')===0){gtag('event','conversion',{send_to:'${ADS}/npz7CMeUw8odENq2l7JF',value:1.0,currency:'GBP'});}
else if(h.indexOf('wa.me')>-1||h.indexOf('whatsapp')>-1){gtag('event','conversion',{send_to:'${ADS}/pMhaCMqUw8odENq2l7JF',value:1.0,currency:'GBP'});}},true);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script dangerouslySetInnerHTML={{ __html: GTAG_INIT }} />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${TAG}`} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Fab />
        <Effects />
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <Analytics />
      </body>
    </html>
  );
}
