import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteUrl, localePath } from "@/lib/site";
import { locales } from "@/lib/texts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [{ path: "/", priority: 1 }, ...projects.map((p) => ({ path: `/work/${p.slug}`, priority: 0.8 }))];
  return pages.flatMap(({ path, priority }) => {
    const languages = Object.fromEntries(locales.map((l) => [l, absoluteUrl(localePath(l, path))]));
    return locales.map((lang) => ({
      url: languages[lang],
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
