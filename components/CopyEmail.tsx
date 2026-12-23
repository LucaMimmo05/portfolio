"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { texts } from "@/lib/texts";

export default function CopyEmail() {
  const t = texts.contact;
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(null), 2200);
    return () => clearTimeout(timer);
  }, [result]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setResult(t.copied);
    } catch {
      setResult(t.copyFailed);
    }
  };

  return (
    <button className={result ? "cp ok" : "cp"} type="button" aria-label={result ?? t.copyLabel} aria-live="polite" onClick={copy}>
      {result ?? t.copy}
    </button>
  );
}
