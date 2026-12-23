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

export const casePath = (slug: string) => `/work/${slug}`;
