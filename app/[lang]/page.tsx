import type { Metadata } from "next";
import { notFound } from "next/navigation";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Opening from "@/components/Opening";
import Projects from "@/components/Projects";
import Reveal from "@/components/Reveal";
import Skills from "@/components/Skills";
import { JsonLd, homeJsonLd } from "@/lib/jsonld";
import { alternatesFor } from "@/lib/site";
import { hasLocale } from "@/lib/texts";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { alternates: alternatesFor(lang) } : {};
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <JsonLd data={homeJsonLd(lang)} />
      <Opening />
      <main>
        <Hero lang={lang} />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Contact lang={lang} />
      </main>
      <Reveal selector=".end" />
    </>
  );
}
