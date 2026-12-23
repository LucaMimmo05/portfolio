import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/CaseStudy";
import { getProject, projects } from "@/data/projects";
import { JsonLd, projectJsonLd } from "@/lib/jsonld";
import { casePath, site } from "@/lib/site";
import { texts } from "@/lib/texts";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const description = texts.projects[project.key].desc;
  const title = `${project.title} | ${texts.seo.projectSuffix}`;
  const url = casePath(project.slug);

  return {
    title: { absolute: title },
    description,
    keywords: [project.title, ...project.tags, site.name],
    alternates: { canonical: url },
    openGraph: { type: "article", url, siteName: site.name, locale: "it_IT", title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd data={projectJsonLd(project, texts.projects[project.key].overview)} />
      <CaseStudy project={project} />
    </>
  );
}
