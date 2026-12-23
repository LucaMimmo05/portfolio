import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Background from "@/components/Background";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { openingScript } from "@/lib/opening-script";
import { JsonLd, personJsonLd } from "@/lib/jsonld";
import { site, siteUrl } from "@/lib/site";
import { texts } from "@/lib/texts";
import "./globals.css";

const display = Red_Hat_Display({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "700"] });
const text = Red_Hat_Text({ variable: "--font-text", subsets: ["latin"], weight: ["400", "500"] });
const { seo } = texts;

export const viewport: Viewport = { themeColor: "#0a0d14", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: seo.title, template: `%s | ${site.name}` },
  description: seo.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  keywords: [
    "Luca Mimmo",
    "sviluppatore web",
    "sviluppatore full-stack",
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
  openGraph: { type: "website", url: "/", siteName: site.name, locale: "it_IT", title: seo.title, description: seo.description },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The opening script adds a class before React starts, hence suppressHydrationWarning
    <html lang="it" className={`${display.variable} ${text.variable} top`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: openingScript }} />
      </head>
      <body>
        <JsonLd data={personJsonLd()} />
        <Background />
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
