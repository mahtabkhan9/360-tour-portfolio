import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "InnoAI Labs 360° · Virtual tours worldwide",
    short_name: "InnoAI 360°",
    description: "360° virtual tours and 3D property walkthroughs for places anywhere, from Bengaluru, India.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf7",
    theme_color: "#fafaf7",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/logo.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
