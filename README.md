# lucamimmo.dev

Personal portfolio built with Next.js and TypeScript. The site is in Italian (`/`) and English (`/en`).

## Stack

- **Framework** - Next.js 16 (App Router)
- **Language** - TypeScript
- **Styling** - plain CSS in `app/globals.css`
- **Fonts** - Red Hat Display (titles), Red Hat Text (body), via `next/font`
- **Deployment** - Vercel

## Features

- One liquid background behind every page, drawn on a small 2D canvas (no WebGL). Each section states its colour with `data-liquid` and the colours mix in between
- Opening, only when the site is first loaded on the homepage
- Project carousel: drag, arrows, dots or keyboard. The chosen screen grows into its case study (React `<ViewTransition>`, experimental in Next.js)
- Case studies on their own pages (`/work/[slug]`) with enlargeable screenshots
- Everything rests under `prefers-reduced-motion`
- SEO: per-page metadata, canonical URLs, generated share images, JSON-LD, `sitemap.xml`, `robots.txt`, web manifest
- Contact form via [Resend](https://resend.com) (`/api/contact`) with honeypot, minimum fill time, validation, same-origin check and a per-IP rate limit
- Two languages with hreflang alternates and a switch in the bar. Italian pages are built under `/it` and served at the root by a rewrite in `next.config.ts`; `/it/...` redirects there
- Vercel Web Analytics

## Project structure

```
app/
  [lang]/layout.tsx       # Fonts, metadata, background, bar and footer
  [lang]/page.tsx         # Homepage
  [lang]/work/[slug]/     # Case studies + share images
  [lang]/[...rest]/       # Any other address: 404
  api/contact/route.ts    # Contact form endpoint
  globals.css             # All the styles
components/               # One file per section, plus Background, Navbar, Opening, CaseStudy, Screens
lib/
  texts/                  # Every text on the site: it.ts sets the shape, en.ts follows it
  lang.tsx                # Current language for client components
  liquid.ts               # Background and footer name drawing
  site.ts                 # Site URL, contacts, sections, addresses per language
  jsonld.tsx, og.tsx      # Structured data, share images
data/                     # Projects, skills, technology logos
public/img/               # Project screens and the frames of the Blender object
design/homepage/          # The HTML prototype the site comes from, with its design notes
design/vecchio-sito/      # Components of the previous version, not used
```

## Adding a project

1. Add an entry to `data/projects.ts` (slug, links, tags, colours, image prefix).
2. Add its texts under `projects.<key>` in `lib/texts/it.ts` and `lib/texts/en.ts`; `gallery` follows the order of the screens.
3. Add the images: `public/img/f-*.webp` (carousel), `l-*.webp` (logo on a transparent background, carousel on phones), `h-*.webp` (mark), `c/*.webp` (case study).
4. The carousel is designed for three projects.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Sends contact form emails |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (defaults to `https://lucamimmo.dev`) |
| `GOOGLE_SITE_VERIFICATION` | Optional Google Search Console verification token |

## Contact

[lucamimmo2005@outlook.it](mailto:lucamimmo2005@outlook.it) - [linkedin.com/in/lucamimmo](https://www.linkedin.com/in/lucamimmo/) - [github.com/LucaMimmo05](https://github.com/LucaMimmo05)
