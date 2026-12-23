import { absoluteUrl, casePath, localePath, site, siteUrl } from "@/lib/site";
import { getTexts, locales, techName, type Lang } from "@/lib/texts";
import type { Project } from "@/data/projects";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

/** Person + WebSite, emitted on every page from the root layout so the entity is always tied to software development. */
export function personJsonLd(lang: Lang) {
  const t = getTexts(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: "Luca",
        familyName: "Mimmo",
        url: siteUrl,
        email: `mailto:${site.email}`,
        jobTitle: "Full-Stack Web Developer",
        description: t.seo.personDescription,
        disambiguatingDescription: t.seo.disambiguatingDescription,
        nationality: { "@type": "Country", name: "Italy" },
        address: { "@type": "PostalAddress", addressCountry: "IT" },
        alumniOf: t.experience.edu.map((e) => ({ "@type": "EducationalOrganization", name: e.name })),
        knowsAbout: [
          "Web development", "React", "Next.js", "TypeScript", "JavaScript", "Angular", "Vue",
          "Java", "Spring Boot", "Quarkus", "Node.js", "PostgreSQL", "MongoDB",
          "REST APIs", "OAuth2", "JWT", "Tailwind CSS",
        ],
        knowsLanguage: ["it", "en"],
        sameAs: [site.github, site.linkedin],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: site.name,
        description: t.seo.description,
        inLanguage: locales,
        publisher: { "@id": personId },
      },
    ],
  };
}

export function homeJsonLd(lang: Lang) {
  const t = getTexts(lang);
  const url = absoluteUrl(localePath(lang));

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name: t.seo.title,
    inLanguage: lang,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };
}

export function projectJsonLd(lang: Lang, project: Project) {
  const t = getTexts(lang);
  const url = absoluteUrl(casePath(lang, project.slug));
  const tags = project.tags.map((tag) => techName(t, tag));
  const repo = project.links.find((l) => l.href.includes("github.com"));
  const live = project.links.find((l) => !l.href.includes("github.com"));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        "@id": `${url}#project`,
        name: project.title,
        description: t.projects[project.key].overview,
        url,
        inLanguage: lang,
        dateCreated: project.year,
        keywords: tags.join(", "),
        programmingLanguage: tags,
        author: { "@id": personId, "@type": "Person", name: site.name, url: siteUrl },
        ...(repo && { codeRepository: repo.href }),
        ...(live && { sameAs: live.href }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.seo.home, item: absoluteUrl(localePath(lang)) },
          { "@type": "ListItem", position: 2, name: t.work.label, item: absoluteUrl(localePath(lang, "/#work")) },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
}
