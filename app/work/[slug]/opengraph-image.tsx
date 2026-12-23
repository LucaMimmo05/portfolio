import { getProject } from "@/data/projects";
import { ogSize, renderCaseStudyOg, renderHomeOg } from "@/lib/og";
import { casePath } from "@/lib/site";
import { texts } from "@/lib/texts";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Caso studio di Luca Mimmo";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) return renderHomeOg();
  return renderCaseStudyOg({
    projectKey: project.key,
    label: `${project.title} · ${texts.seo.projectSuffix}`,
    path: `lucamimmo.dev${casePath(project.slug)}`,
  });
}
