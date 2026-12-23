import { getProject } from "@/data/projects";
import { ogSize, renderCaseStudyOg, renderHomeOg } from "@/lib/og";
import { casePath } from "@/lib/site";
import { getTexts, hasLocale } from "@/lib/texts";

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateImageMetadata({ params }: Props) {
  const { lang } = await params;
  return [{ id: "share", size: ogSize, contentType: "image/png", alt: getTexts(hasLocale(lang) ? lang : "it").og.caseAlt }];
}

export default async function Image({ params }: Props) {
  const { lang: value, slug } = await params;
  const lang = hasLocale(value) ? value : "it";
  const project = getProject(slug);
  if (!project) return renderHomeOg(lang);
  return renderCaseStudyOg({
    lang,
    projectKey: project.key,
    label: `${project.title} · ${getTexts(lang).seo.projectSuffix}`,
    path: `lucamimmo.dev${casePath(lang, project.slug)}`,
  });
}
