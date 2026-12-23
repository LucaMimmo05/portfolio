import type { MetadataRoute } from "next";
import { getTexts } from "@/lib/texts";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Luca Mimmo | Portfolio",
    short_name: "Luca Mimmo",
    description: getTexts("it").seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0d14",
    theme_color: "#0a0d14",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  };
}
