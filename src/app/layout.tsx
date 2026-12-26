import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SITE, SOCIAL } from "@/content/site";
import { BRAND, KEYWORDS, organizationGraph, pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

/** Body and interface text: Instrument Sans, a sober grotesque with a little character. */
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], display: "swap" });
/** Headings and big figures: Bricolage Grotesque, with its optical-size axis so large type tightens up. */
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], axes: ["opsz"], display: "swap" });

const description =
  "360° virtual tours and 3D property walkthroughs for sample flats, hotels, wedding venues and campuses, anywhere in the world. Built by a team from IIT in Bengaluru, India.";

const home = pageMeta({
  title: "360° virtual tours worldwide · InnoAI Labs 360°, Bengaluru, India",
  absoluteTitle: true,
  description,
  path: "/",
  image: "/og/home.jpg",
  imageAlt: "InnoAI Labs 360°: virtual tours for places anywhere in the world",
});

export const metadata: Metadata = {
  ...home,
  alternates: undefined,
  metadataBase: new URL(SITE.url),
  title: { default: "360° virtual tours worldwide · InnoAI Labs 360°, Bengaluru, India", template: `%s · ${BRAND}` },
  applicationName: BRAND,
  authors: [{ name: "Avinash Kumar", url: SOCIAL.linkedin }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Virtual tours",
  keywords: [...KEYWORDS.core, ...KEYWORDS.realEstate.slice(0, 2), "hotel virtual tour", "wedding venue virtual tour"],
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  other: { "geo.region": "IN-KA", "geo.placename": "Bengaluru", "geo.position": "12.97;77.59", ICBM: "12.97, 77.59" },
};

export const viewport: Viewport = {
  themeColor: "#fafaf7",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${instrument.variable} ${bricolage.variable} antialiased`} suppressHydrationWarning>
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
        <WhatsAppFloat />
        <JsonLd data={organizationGraph()} />
      </body>
    </html>
  );
}
