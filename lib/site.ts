import { locales, type Lang } from "@/lib/texts";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucamimmo.dev").replace(/\/$/, "");

export const site = {
  name: "Luca Mimmo",
  email: "lucamimmo2005@outlook.it",
  github: "https://github.com/LucaMimmo05",
  linkedin: "https://www.linkedin.com/in/lucamimmo/",
  cv: "/cv/Luca_Mimmo_CV_IT.pdf",
};

export const absoluteUrl = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

/** Sections of the homepage that have an entry in the navigation. */
export const sections = ["work", "experience", "skills", "contact"] as const;
export type Section = (typeof sections)[number];

/** Address of a page in a language: Italian lives at the root, English under /en. */
export function localePath(lang: Lang, path = "/") {
  if (lang === "it") return path;
  return `/${lang}${path.replace(/^\/(?=#|$)/, "")}`;
}

/** The page's address without its language. While prerendering, Italian pages are seen under /it. */
export const neutralPath = (pathname: string) => pathname.replace(/^\/(it|en)(?=\/|$)/, "") || "/";

export const casePath = (lang: Lang, slug: string) => localePath(lang, `/work/${slug}`);

/** Canonical address of a page plus its versions in every language. */
export const alternatesFor = (lang: Lang, path = "/") => ({
  canonical: localePath(lang, path),
  languages: {
    ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
    // Visitors who read neither language get English
    "x-default": localePath("en", path),
  },
});

export const ogLocale: Record<Lang, string> = { it: "it_IT", en: "en_US" };
