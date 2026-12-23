"use client";

import { useEffect, useRef, useState } from "react";
import { useTexts } from "@/lib/lang";

type Status = "idle" | "sending" | "sent" | "error" | "limited";

export default function ContactForm() {
  const t = useTexts().contact;
  const [status, setStatus] = useState<Status>("idle");
  // Anti-spam, checked by the API: when the form appeared, and a field people never see
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), startedAt: startedAt.current }),
      });
      setStatus(res.ok ? "sent" : res.status === 429 ? "limited" : "error");
      if (!res.ok) return;
      form.reset();
      startedAt.current = Date.now();
    } catch {
      setStatus("error");
    }
  };

  const failed = status === "error" || status === "limited";
  return (
    <form onSubmit={send}>
      <label>
        {t.nameLabel}
        <input name="name" autoComplete="name" placeholder={t.name} maxLength={100} required />
      </label>
      <label>
        {t.emailLabel}
        <input name="email" type="email" autoComplete="email" placeholder={t.email} maxLength={254} required />
      </label>
      <label>
        {t.messageLabel}
        <textarea name="message" rows={5} placeholder={t.message} minLength={10} maxLength={5000} required />
      </label>
      <div className="hp" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </button>
      <p role="status" className={failed ? "err" : undefined}>
        {status === "sent" ? t.sent : failed ? t[status] : ""}
      </p>
    </form>
  );
}
