import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Graduate, Saira_Condensed } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessJsonLd } from "@/lib/seo";
import { site } from "@/content/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

// Logo typefaces (match the Pioneer Cabinets & Flooring logo)
const logo = Graduate({ subsets: ["latin"], weight: "400", variable: "--font-logo-face", display: "swap" });
const logoSub = Saira_Condensed({ subsets: ["latin"], weight: ["600"], variable: "--font-logo-sub-face", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Kitchen Cabinets in Elyria, Ohio | Pioneer Cabinets & Flooring",
    template: "%s | Pioneer Cabinets & Flooring",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "kitchen cabinets Elyria Ohio",
    "kitchen cabinetry Northeast Ohio",
    "kitchen cabinets Lorain County",
    "kitchen cabinet design Elyria",
    "kitchen remodeling cabinetry",
  ],
  openGraph: { siteName: site.name, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image" },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#f8f5ef",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${logo.variable} ${logoSub.variable}`}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={localBusinessJsonLd()} />
        <Analytics />
      </body>
    </html>
  );
}
