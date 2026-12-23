import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTexts, hasLocale } from "@/lib/texts";

export async function generateMetadata({ params }: PageProps<"/[lang]/[...rest]">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getTexts(lang).notFound.title } : {};
}

/** Any other address: the 404 page, in the language of the address. */
export default function Unknown() {
  notFound();
}
