import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Instrument_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CONTACT, SITE } from "@/content/site";
import "./globals.css";

/** One family for everything: Instrument Sans, a sober grotesque with a little character. */
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], display: "swap" });

const description =
  "360° virtual tours and 3D property explorers in Bengaluru for sample flats, hotels and resorts, wedding venues, offices, campuses and heritage sites. Built by software engineers, owned by you.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "InnoAI Labs 360° · Virtual tours in Bengaluru, India",
    template: "%s · InnoAI Labs 360°",
  },
  description,
  keywords: [
    "360 virtual tour Bangalore",
    "virtual tour Bengaluru",
    "sample flat virtual tour",
    "real estate 360 tour",
    "hotel virtual tour",
    "wedding venue virtual tour",
    "3D property explorer",
  ],
  openGraph: {
    title: "InnoAI Labs 360° · Virtual tours in Bengaluru, India",
    description,
    images: [{ url: "/images/hero-4-coast-day.webp", width: 2400, height: 1350 }],
    type: "website",
    locale: "en_IN",
    siteName: "InnoAI Labs 360°",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fafaf7",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "InnoAI Labs",
  description,
  url: SITE.url,
  email: CONTACT.email,
  areaServed: [
    { "@type": "City", name: "Bengaluru" },
    { "@type": "State", name: "Karnataka" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  knowsAbout: ["360° virtual tours", "3D property explorers", "Real estate marketing", "Web development"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${instrument.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen bg-page text-fg" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only z-[90] rounded-[10px] bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Suspense fallback={<div className="fixed inset-x-0 top-0 z-50 h-16" />}>
          <Header />
        </Suspense>
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
