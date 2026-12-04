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

const GA = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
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
        <Analytics id={GA} />
      </body>
    </html>
  );
}
