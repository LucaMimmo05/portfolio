import type { Texts } from "@/lib/texts";

export type ProjectKey = keyof Texts["projects"];
export type LinkKind = "live" | "frontend" | "backend" | "code";

export type Project = {
  slug: string;
  key: ProjectKey;
  title: string;
  year: string;
  /** Technologies, by their name in data/icons.ts when they have a logo. */
  tags: string[];
  /** The first link is the main one. */
  links: { kind: LinkKind; href: string }[];
  /** Host shown in the drawn browser bar. */
  host: string;
  /** Prefix of its images: /img/f-<image>.webp (carousel), /img/l-<image>.webp (logo, carousel on phones), /img/h-<image>.webp (mark), /img/c/<image>-<n>.webp (screens). */
  image: string;
  /** The project's own colour, bright and dark: background, buttons, selection. */
  tint: readonly [bright: string, dark: string];
  /** Background of the logo card shown on phones. */
  card: string;
};

export const projects: Project[] = [
  {
    slug: "newmann",
    key: "newmann",
    title: "Newmann",
    year: "2026",
    tags: ["Java", "Spring Boot", "Next.js", "API REST", "OAuth2", "Gmail API", "Microsoft Graph", "Stripe"],
    links: [{ kind: "live", href: "https://newmann.ai" }],
    host: "newmann.ai",
    image: "newmann",
    tint: ["#127a7c", "#0b4d50"],
    card: "#f7f7f7",
  },
  {
    slug: "devhub",
    key: "devhub",
    title: "DevHub",
    year: "2025",
    tags: ["React", "TypeScript", "Java", "Quarkus", "PostgreSQL", "GitHub API"],
    links: [
      { kind: "live", href: "https://devhub-fe.vercel.app/" },
      { kind: "frontend", href: "https://github.com/LucaMimmo05/devhub-fe" },
      { kind: "backend", href: "https://github.com/LucaMimmo05/devhub-be" },
    ],
    host: "devhub-fe.vercel.app",
    image: "devhub",
    tint: ["#1740b0", "#0f2a78"],
    card: "#121924",
  },
  {
    slug: "pokemon-app",
    key: "pokemon",
    title: "Pokezone",
    year: "2025",
    tags: ["Angular", "TypeScript", "PokéAPI", "ApexCharts"],
    links: [
      { kind: "live", href: "https://pokezone-phi.vercel.app/" },
      { kind: "code", href: "https://github.com/LucaMimmo05/pokezone" },
    ],
    host: "pokezone-phi.vercel.app",
    image: "pokezone",
    tint: ["#c20002", "#7d0a10"],
    card: "#c20002",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Words on a project's link: "Open DevHub", "Frontend code". Newmann is known by its address. */
export function linkLabel(texts: Texts, project: Project, kind: LinkKind) {
  const label = texts.work.links[kind];
  return kind === "live" ? `${label} ${project.key === "newmann" ? project.host : project.title}` : label;
}
