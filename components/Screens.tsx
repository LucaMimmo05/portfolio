"use client";

import { createContext, useContext, useRef, useState } from "react";
import { useTexts } from "@/lib/lang";

type Screen = { src: string; alt: string };
const Open = createContext<(screen: Screen) => void>(() => {});

/** Wraps a case study and shows its screenshots enlarged, in one dialog. */
export default function Screens({ children }: { children: React.ReactNode }) {
  const texts = useTexts();
  const t = texts.projectPage;
  const dialog = useRef<HTMLDialogElement>(null);
  const [screen, setScreen] = useState<Screen | null>(null);
  const open = (next: Screen) => {
    setScreen(next);
    dialog.current!.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  return (
    <Open value={open}>
      {children}
      <dialog
        ref={dialog}
        className="zoom"
        aria-label={t.zoomed}
        onClick={() => dialog.current!.close()}
        onClose={() => {
          document.documentElement.style.overflow = "";
          setScreen(null);
        }}
      >
        <button className="mb" type="button" aria-label={t.closeZoom}>
          <span className="tx" aria-hidden="true">
            {texts.nav.close}
          </span>
          <span className="ic" aria-hidden="true" />
        </button>
        {screen && (
          <>
            <img src={screen.src} alt="" width="2400" height="1500" style={{ width: "auto", height: "auto" }} />
            <p>{screen.alt}</p>
          </>
        )}
      </dialog>
    </Open>
  );
}

/** A screenshot in its frame, enlarged on click. */
export function Shot({ src, alt, host }: Screen & { host?: string }) {
  const open = useContext(Open);
  const t = useTexts().projectPage;
  return (
    <button className="zm" type="button" aria-label={`${t.zoom}: ${alt}`} onClick={() => open({ src, alt })}>
      <span className="fr">
        {host && <span className="ba">{host}</span>}
        <img src={src} alt="" width="2400" height="1500" loading="lazy" decoding="async" />
      </span>
    </button>
  );
}
