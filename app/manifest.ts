import type { MetadataRoute } from "next";
import { siteAuthor, siteSeo } from "@/app/lib/site-content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteSeo.siteName,
    short_name: siteAuthor.name,
    description: siteSeo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fff7ef",
    theme_color: "#07111f",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
