import { ogSize, renderHomeOg } from "@/lib/og";
import { getTexts, hasLocale } from "@/lib/texts";

export async function generateImageMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return [{ id: "share", size: ogSize, contentType: "image/png", alt: getTexts(hasLocale(lang) ? lang : "it").og.homeAlt }];
}

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return renderHomeOg(hasLocale(lang) ? lang : "it");
}
