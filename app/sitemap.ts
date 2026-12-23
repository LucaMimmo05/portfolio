import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { absoluteUrl, casePath } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ path: "/", priority: 1 }, ...projects.map((p) => ({ path: casePath(p.slug), priority: 0.8 }))].map(({ path, priority }) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
