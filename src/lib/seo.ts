import type { Metadata } from "next";
import { CONTACT, SITE, SOCIAL } from "@/content/site";
import { SERVICES } from "@/content/offer";

/**
 * Search and sharing metadata in one place.
 *
 * Keywords go where search engines weigh them: the title, the description,
 * the h1 and the first paragraph of each page. Never repeat them to fill
 * space. Google treats keyword stuffing as spam and demotes the page.
 */

export const BRAND = "InnoAI Labs 360°";

/** Phrases people search for, by intent. Used in titles and copy, not dumped in a list. */
export const KEYWORDS = {
  core: ["360 virtual tour services", "360 virtual tour company", "3D virtual tour", "360 virtual tour Bengaluru", "360 virtual tour Bangalore"],
  realEstate: ["real estate virtual tour", "sample flat virtual tour", "3D property walkthrough", "virtual property tour"],
  venues: ["hotel virtual tour", "resort 360 tour", "wedding venue virtual tour", "banquet hall 360 tour"],
  other: ["office virtual tour", "college campus virtual tour", "temple virtual tour", "heritage site 360 tour"],
};

type PageSeo = {
  /** Page part of the title; the brand is appended by the root template. */
  title: string;
  description: string;
  /** Path from the site root, starting with "/". */
  path: string;
  /** A 1200×630 image in /public/og. */
  image: string;
  imageAlt: string;
  /** Use the title as written, without the brand template. */
  absoluteTitle?: boolean;
};

export function pageMeta({ title, description, path, image, imageAlt, absoluteTitle }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${BRAND}`;
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt, type: "image/jpeg" }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: BRAND,
      locale: "en_IN",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

const abs = (path: string) => `${SITE.url}${path}`;

export const ORG_ID = abs("/#organization");
const SITE_ID = abs("/#website");

/** Who we are, for the knowledge panel and local results. Facts only: no rating, price or phone. */
export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: SITE.name,
        alternateName: BRAND,
        url: abs("/"),
        logo: abs("/logo.png"),
        image: abs("/og/home.jpg"),
        description:
          "360° virtual tours and 3D property explorers for sample flats, hotels and resorts, wedding venues, offices, campuses and heritage sites, anywhere in the world. Based in Bengaluru, India.",
        email: CONTACT.email,
        ...(CONTACT.whatsappNumber ? { telephone: `+${CONTACT.whatsappNumber}` } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.city,
          addressRegion: SITE.region,
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: 12.97, longitude: 77.59 },
        /** The team is in Bengaluru; projects can be anywhere. */
        areaServed: "Worldwide",
        founder: {
          "@type": "Person",
          name: "Avinash Kumar",
          jobTitle: "AI and backend engineer",
          sameAs: [SOCIAL.linkedin],
        },
        knowsAbout: [
          "360° virtual tours",
          "3D property walkthroughs",
          "Real estate marketing",
          "Hotel and venue marketing",
          "Web development",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "360° tour services",
          itemListElement: SERVICES.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.body },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: abs("/"),
        name: BRAND,
        inLanguage: "en-IN",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceList() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: SERVICES.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.name,
        description: s.body,
        serviceType: s.name,
        provider: { "@id": ORG_ID },
        areaServed: "Worldwide",
        url: abs(`/services#${s.id}`),
      },
    })),
  };
}
