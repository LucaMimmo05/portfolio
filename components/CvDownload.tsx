"use client";
import { useLang } from "@/context/LangContext";

// Only the Italian CV is published for now, on both language versions of the site
const CV_HREF = "/cv/Luca_Mimmo_CV_IT.pdf";

/** CV download link. */
export default function CvDownload({ className = "" }: { className?: string }) {
  const { t } = useLang();

  return (
    <a
      href={CV_HREF}
      download="Luca_Mimmo_CV.pdf"
      className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-white/80 ring-1 ring-white/12 hover:text-white hover:ring-white/30 transition-[color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${className}`}
    >
      {t.cv.download}
      <span className="font-mono text-xs text-white/60">PDF · IT</span>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true">
        <path d="M12 4v12M6 11l6 6 6-6M5 20h14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
