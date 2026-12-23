import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Background from "@/components/Background";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { openingScript } from "@/lib/opening-script";
import { JsonLd, personJsonLd } from "@/lib/jsonld";
import { LangProvider } from "@/lib/lang";
import { localePath, ogLocale, site, siteUrl } from "@/lib/site";
import { getTexts, hasLocale, locales } from "@/lib/texts";
import "../globals.css";

const display = Red_Hat_Display({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "700"] });
const text = Red_Hat_Text({ variable: "--font-text", subsets: ["latin"], weight: ["400", "500"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#0a0d14", colorScheme: "dark" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { seo } = getTexts(lang);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: seo.title, template: `%s | ${site.name}` },
    description: seo.description,
    applicationName: site.name,
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    keywords: [
      "Luca Mimmo",
      ...(lang === "it" ? ["sviluppatore web", "sviluppatore full-stack"] : []),
      "web developer",
      "full-stack developer",
      "React developer",
      "Next.js developer",
      "Java developer",
      "Spring Boot",
      "TypeScript",
      "portfolio",
      "Gallarate",
    ],
    openGraph: { type: "website", url: localePath(lang), siteName: site.name, locale: ogLocale[lang], alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]), title: seo.title, description: seo.description },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    // The opening script adds a class before React starts, hence suppressHydrationWarning
    <html lang={lang} className={`${display.variable} ${text.variable} top`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: openingScript }} />
      </head>
      <body>
        <JsonLd data={personJsonLd(lang)} />
        <Background />
        <LangProvider lang={lang}>
          <Navbar />
          {children}
          <Footer lang={lang} />
        </LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
