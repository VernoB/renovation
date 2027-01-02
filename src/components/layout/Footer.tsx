"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { Logo } from "./Header";
import { trackEvent } from "@/lib/analytics";

export function MobileActionBar({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.35fr] gap-2 border-t border-ink/10 bg-paper-light/95 p-2.5 pb-[max(.65rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
    <a href="tel:+15068716122" onClick={() => trackEvent("phone_click")} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/20 text-sm font-extrabold"><Phone size={17} />{m.common.call}</a>
    <Link href={localizedPath(locale, "/booking")} onClick={() => trackEvent("cta_estimate_click", { location: "mobile-bar" })} className="flex min-h-12 items-center justify-center rounded-full bg-copper px-4 text-sm font-extrabold text-white">{m.common.estimate}</Link>
  </div>;
}

export function Footer({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <footer className="bg-[#101715] pb-24 pt-16 text-white md:pb-8">
    <div className="container-x">
      <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_.8fr]">
        <div><Logo locale={locale} inverse /><p className="mt-6 max-w-sm text-sm leading-7 text-white/75">{m.footer.tagline}</p></div>
        <div><p className="eyebrow text-white/70">{m.footer.explore}</p><div className="mt-5 grid gap-3 text-sm">{[{ href: "/services", label: m.nav.services }, { href: "/portfolio", label: m.nav.portfolio }, { href: "/locations", label: m.nav.locations }, { href: "/blog", label: m.nav.blog }, { href: "/guides", label: m.nav.guides }, { href: "/privacy", label: m.footer.legal }].map((item) => <Link key={item.href} href={localizedPath(locale, item.href)} className="text-white/75 hover:text-copper-light">{item.label}</Link>)}</div></div>
        <div><p className="eyebrow text-white/70">{m.footer.contact}</p><address className="mt-5 grid gap-3 text-sm not-italic"><a href="tel:+15068716122" onClick={() => trackEvent("phone_click")} className="text-white/75 hover:text-copper-light">{siteConfig.contact.phoneDisplay}</a><a href={`mailto:${siteConfig.contact.email}`} className="break-all text-white/75 hover:text-copper-light">{siteConfig.contact.email}</a><span className="text-white/70">{siteConfig.contact.address.display}</span><span className="text-white/70">{siteConfig.contact.name}</span></address><p className="mt-5 text-xs leading-6 text-white/70">{m.footer.hours}</p></div>
      </div>
      <div className="flex flex-col gap-4 pt-7 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between"><p>© {new Date().getFullYear()} {siteConfig.legalName} {m.footer.rights}</p><p>{siteConfig.certifications.join(" · ")}</p></div>
    </div>
  </footer>;
}
