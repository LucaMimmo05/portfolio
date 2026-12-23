import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import { OutArrow, SocialIcon } from "@/components/icons";
import { site } from "@/lib/site";
import { getTexts, type Lang } from "@/lib/texts";

const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

export default function Contact({ lang }: { lang: Lang }) {
  const t = getTexts(lang).contact;
  return (
    <section id="contact" aria-labelledby="contact-title" data-liquid="#143aab">
      <div className="end">
        <div className="eg">
          <div>
            <h2 className="big2" id="contact-title">
              {t.title}
            </h2>
            <p className="sb">{t.intro}</p>
            <ul className="rc">
              <li>
                <a href={`mailto:${site.email}`}>
                  <SocialIcon name="mail" />
                  <span>{site.email}</span>
                  <OutArrow />
                </a>
                <CopyEmail />
              </li>
              <li>
                <a href={site.linkedin} rel="me">
                  <SocialIcon name="linkedin" />
                  <span>{shortUrl(site.linkedin)}</span>
                  <OutArrow />
                </a>
              </li>
              <li>
                <a href={site.github} rel="me">
                  <SocialIcon name="github" />
                  <span>{shortUrl(site.github)}</span>
                  <OutArrow />
                </a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
