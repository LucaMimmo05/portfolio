import { icons } from "@/data/icons";

const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.128 2.062 2.062 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

/** Logo of a technology; nothing when there is no logo for it. */
export function TechIcon({ name }: { name: string }) {
  const d = icons[name];
  if (!d) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function SocialIcon({ name }: { name: "mail" | "linkedin" | "github" }) {
  if (name === "mail")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
        <path d="m3.5 7 8.5 6.5L20.5 7" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={name === "github" ? icons["GitHub API"] : LINKEDIN} />
    </svg>
  );
}

/** Diagonal arrow. */
export function Arrow() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path d="M3 15 15 3M5 3h10v10" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function OutArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export const LM = "M0 0H2V6.1H5.2V8H0ZM6 8V0H8.1L10.8 3.6L13.5 0H15.6V8H13.6V3.2L10.8 6.9L8 3.2V8Z";

export function Logo() {
  return (
    <svg viewBox="0 0 15.6 8" width="47" height="24" aria-hidden="true">
      <path d={LM} fill="#fff" />
    </svg>
  );
}
