"use client";

import { useEffect } from "react";
import { useBooking } from "./context";

declare global {
  interface Window {
    phanerooTurnstile?: (token: string) => void;
    phanerooTurnstileExpired?: () => void;
  }
}

function getNonceFromDocument() {
  if (typeof document === "undefined") return undefined;
  return document.querySelector<HTMLScriptElement>("script[nonce]")?.nonce || undefined;
}

export function TurnstileField() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const { setForm } = useBooking();

  useEffect(() => {
    if (!siteKey) return;
    window.phanerooTurnstile = (token: string) => setForm((current) => ({ ...current, turnstileToken: token }));
    window.phanerooTurnstileExpired = () => setForm((current) => ({ ...current, turnstileToken: "" }));

    const existing = document.querySelector<HTMLScriptElement>('script[data-phaneroo-turnstile="true"]');
    if (existing) return;
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    script.async = true;
    script.defer = true;
    script.dataset.phanerooTurnstile = "true";
    const nonce = getNonceFromDocument();
    if (nonce) script.nonce = nonce;
    document.head.appendChild(script);

    return () => {
      delete window.phanerooTurnstile;
      delete window.phanerooTurnstileExpired;
    };
  }, [setForm, siteKey]);

  if (!siteKey) return null;
  return <div className="mt-6">
    <div className="cf-turnstile" data-sitekey={siteKey} data-callback="phanerooTurnstile" data-expired-callback="phanerooTurnstileExpired" data-theme="light" />
  </div>;
}