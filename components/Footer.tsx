import Link from "next/link";
import FooterName from "@/components/FooterName";
import { SocialIcon } from "@/components/icons";
import { projects } from "@/data/projects";
import { casePath, localePath, sections, site } from "@/lib/site";
import { getTexts, type Lang } from "@/lib/texts";

export default function Footer({ lang }: { lang: Lang }) {
  const texts = getTexts(lang);
  const t = texts.footer;
  const nav = texts.nav;
  return (
    <footer data-liquid="black">
      <div className="fg">
        <div>
          <p className="cl">{texts.role}</p>
          <div className="so">
            <a href={site.linkedin} rel="me" aria-label="LinkedIn">
              <SocialIcon name="linkedin" />
            </a>
            <a href={site.github} rel="me" aria-label="GitHub">
              <SocialIcon name="github" />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email">
              <SocialIcon name="mail" />
            </a>
          </div>
        </div>
        <div>
          <h3>{nav.contact}</h3>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a href={site.github}>GitHub</a>
            </li>
            <li>
              <a href={site.cv}>{texts.cv}</a>
            </li>
          </ul>
        </div>
        <nav aria-label={nav.sectionsFooter}>
          <h3>{nav.sections}</h3>
          <ul>
            {sections.map((id) => (
              <li key={id}>
                <Link href={localePath(lang, `/#${id}`)}>{nav[id]}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={nav.caseStudiesFooter}>
          <h3>{nav.caseStudies}</h3>
          <ul>
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={casePath(lang, p.slug)}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <FooterName />
      <div className="fb">
        <span>
          © 2026 {site.name}. {t.rights}
        </span>
        <a href="#top">{t.top}</a>
      </div>
    </footer>
  );
}
