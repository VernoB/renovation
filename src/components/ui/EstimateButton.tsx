"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/types/content";
import { localizedPath } from "@/messages";
import { trackEvent } from "@/lib/analytics";

export function EstimateButton({ locale, label, className = "", light = false }: { locale: Locale; label: string; className?: string; light?: boolean }) {
  const variant = light ? "bg-white text-ink hover:bg-paper" : "bg-copper text-white shadow-[0_10px_30px_rgba(183,101,61,.22)]";
  return <Link href={localizedPath(locale, "/booking")} onClick={() => trackEvent("cta_estimate_click")} className={`cta-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors ${variant} ${className}`}>{label}<ArrowRight aria-hidden="true" size={17} /></Link>;
}
