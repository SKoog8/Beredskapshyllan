import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/site";

// Webbappmanifest: ikoner för Android, Chrome och sökmotorer.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: "Guider, checklista och faktabas om hemberedskap.",
    start_url: "/",
    display: "browser",
    background_color: "#f4efe4",
    theme_color: "#3d5a3a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
