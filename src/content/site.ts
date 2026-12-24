/**
 * Locale-independent site data: who we are, how to reach us, navigation.
 * Facts that are not confirmed yet are left null and hidden by the UI
 * (see README → "Open questions").
 */

/**
 * Where the site is live. Link previews (WhatsApp, LinkedIn, X) load the share
 * image from this address, so it must be the real one:
 * 1. NEXT_PUBLIC_SITE_URL, if set (use it for a custom domain);
 * 2. otherwise the production address Vercel or Netlify provides at build time;
 * 3. otherwise localhost, for local development.
 */
function siteUrl() {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const netlify = process.env.NETLIFY === "true" ? process.env.URL : undefined;
  const url =
    process.env.NEXT_PUBLIC_SITE_URL || (vercel ? `https://${vercel}` : undefined) || netlify || "http://localhost:3000";
  return url.replace(/\/$/, "");
}

export const SITE = {
  name: "InnoAI Labs",
  product: "360° tours",
  /** The public address, used in share images, canonical links, the sitemap and robots.txt. */
  url: siteUrl(),
  city: "Bengaluru",
  region: "Karnataka",
  country: "India",
  /** City centre, shown as meta in the footer. Not a street address. */
  coordinates: "12.97° N, 77.59° E",
  copyrightYear: 2026,
};

export const CONTACT = {
  email: "kumaravinash.job@gmail.com",
  /** Set to an E.164 number without "+" (e.g. "919800000000") to show WhatsApp and call buttons. */
  whatsappNumber: null as string | null,
  phoneDisplay: null as string | null,
};

export const SOCIAL = {
  github: "https://github.com/aiinno-labs",
  linkedin: "https://www.linkedin.com/in/avinash-kumar-5270a3212/",
};

export const NAV = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(text: string) {
  if (!CONTACT.whatsappNumber) return null;
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** Permissions granted to embedded tours: gyroscope for phone look-around, fullscreen, VR. */
export const TOUR_IFRAME_ALLOW =
  "fullscreen; accelerometer; gyroscope; magnetometer; xr-spatial-tracking; autoplay; clipboard-write";
