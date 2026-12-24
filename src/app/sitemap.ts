import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";
import { SITE } from "@/content/site";

/** Every public page, with the main picture of each so it can appear in image search. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const img = (path: string) => [`${SITE.url}${path}`];
  const pages: { path: string; priority: number; image: string; freq: "weekly" | "monthly" }[] = [
    { path: "", priority: 1, image: "/og/home.jpg", freq: "weekly" },
    { path: "/services", priority: 0.9, image: "/og/services.jpg", freq: "monthly" },
    { path: "/industries", priority: 0.9, image: "/og/industries.jpg", freq: "monthly" },
    { path: "/work", priority: 0.8, image: "/og/work.jpg", freq: "weekly" },
    { path: "/process", priority: 0.7, image: "/og/process.jpg", freq: "monthly" },
    { path: "/contact", priority: 0.7, image: "/og/contact.jpg", freq: "monthly" },
    { path: "/about", priority: 0.6, image: "/og/about.jpg", freq: "monthly" },
  ];
  return [
    ...pages.map((p) => ({
      url: `${SITE.url}${p.path || "/"}`,
      lastModified: now,
      changeFrequency: p.freq,
      priority: p.priority,
      images: img(p.image),
    })),
    ...PROJECTS.map((p) => ({
      url: `${SITE.url}/work/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${SITE.url}${p.cover}`, ...p.gallery.slice(0, 4).map((g) => `${SITE.url}${g.src}`)],
    })),
  ];
}
