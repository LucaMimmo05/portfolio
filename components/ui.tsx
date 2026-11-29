import Image from "next/image";
import type { ProjectImage } from "@/data/projects";

/** Flat raised surface for the few panels that sit apart from the page (featured role, contact, case study header). */
export const stageBg = { background: "var(--color-raised)" };

export const icons = [
  // layers
  <path key="a" d="M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 16l9 5 9-5" />,
  // shield
  <path key="b" d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />,
  // bolt
  <path key="c" d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  // code
  <path key="d" d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
];

export const label = "font-mono text-xs text-white/60";

/** Turns a section name into the path it would have as a route: "Chi sono" becomes "/chi-sono". */
function toPath(text: string) {
  return "/" + text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().replace(/\s+/g, "-");
}

/** Section label, written as the route the section would live at, like a line in a request trace. */
export function Pill({ children, as: Tag = "span" }: { children: string; as?: "span" | "div" }) {
  return (
    <Tag className="inline-flex items-center gap-2 font-mono text-xs text-white/60">
      <span className="text-accent">GET</span>
      {toPath(children)}
    </Tag>
  );
}

export function BrowserFrame({ image, alt, url, sizes, priority }: {
  image: ProjectImage;
  alt: string;
  url: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl md:rounded-2xl border border-white/10 bg-raised">
      <div className="flex items-center gap-3 px-4 h-9 border-b border-white/[0.06] bg-white/[0.03]">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
        </div>
        {url && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/[0.05] px-3 py-0.5 text-[11px] text-white/60 font-mono">
            {url}
          </span>
        )}
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      {/* Every screenshot is shown at the same 16:10 ratio, cropped from the top */}
      <div className="relative aspect-[16/10] bg-raised">
        {/* Served as-is: the source WebPs are already small, and skipping re-encoding keeps UI text crisp */}
        <Image src={image.src} fill alt={alt} sizes={sizes} priority={priority} unoptimized className="object-cover object-top" />
      </div>
    </div>
  );
}

/** Host + path of a project's live link (falls back to its first link), shown in the fake address bar. */
export function hostOf(links: readonly { href: string }[]) {
  const live = links.find((l) => !l.href.includes("github.com")) ?? links[0];
  if (!live) return "";
  try {
    const url = new URL(live.href);
    return (url.host + url.pathname).replace(/\/$/, "");
  } catch {
    return live.href;
  }
}
