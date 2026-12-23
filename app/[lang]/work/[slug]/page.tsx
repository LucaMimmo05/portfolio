import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import { getProject, projects } from "@/data/projects";
import { JsonLd, projectJsonLd } from "@/lib/jsonld";
import { alternatesFor, casePath, ogLocale, site } from "@/lib/site";
import { getTexts, hasLocale, techName } from "@/lib/texts";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const texts = getTexts(lang);
  const project = getProject(slug);
  if (!project) return { title: texts.notFound.title };
  const description = texts.projects[project.key].desc;
  const title = `${project.title} | ${texts.seo.projectSuffix}`;

  return {
    title: { absolute: title },
    description,
    keywords: [project.title, ...project.tags.map((tag) => techName(texts, tag)), site.name],
    alternates: alternatesFor(lang, `/work/${slug}`),
    openGraph: { type: "article", url: casePath(lang, slug), siteName: site.name, locale: ogLocale[lang], title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project || !hasLocale(lang)) notFound();

  return (
    <>
      <JsonLd data={projectJsonLd(lang, project)} />
      <CaseStudy lang={lang} project={project} />
    </>
  );
}
