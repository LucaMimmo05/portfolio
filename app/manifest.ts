import type { MetadataRoute } from "next";
import { translations } from "@/lib/translations";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Luca Mimmo | Portfolio",
    short_name: "Luca Mimmo",
    description: translations.it.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0d0c0b",
    theme_color: "#0d0c0b",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
