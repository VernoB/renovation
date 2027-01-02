"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { translatePath } from "@/lib/paths";
import { trackEvent } from "@/lib/analytics";

export function Logo({ locale, inverse = false }: { locale: Locale; inverse?: boolean }) {
  return <Link href={localizedPath(locale)} className="inline-flex min-h-11 items-center gap-3">
    <Image src="/phaneroo-mark.svg" alt="" width={40} height={40} className={`h-10 w-10 rounded-lg ${inverse ? "ring-1 ring-white/40" : "ring-1 ring-ink/10"}`} />
    <span><span className={`block text-lg font-extrabold tracking-tight ${inverse ? "text-white" : "text-ink"}`}>PHANEROO</span><span className={`block text-[.58rem] font-bold tracking-[.22em] ${inverse ? "text-white/75" : "text-ink/65"}`}>RENOVATION INC.</span><span className="sr-only"> — {locale === "fr" ? "accueil" : "home"}</span></span>
  </Link>;
}

export function Header({ locale, overlay }: { locale: Locale; overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const m = getMessages(locale);
  const other: Locale = locale === "en" ? "fr" : "en";
  const current = pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";
  const switched = translatePath(current, locale, other);
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;
  const useOverlay = overlay ?? isHome;
  const inverse = useOverlay && !scrolled && !open;
  const solid = !useOverlay || scrolled || open;
  const nav = [{ href: "/services", label: m.nav.services }, { href: "/portfolio", label: m.nav.portfolio }, { href: "/locations", label: m.nav.locations }, { href: "/blog", label: m.nav.blog }, { href: "/contractors", label: m.nav.contractors }, { href: "/guides", label: m.nav.guides }];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid ? "bg-paper-light/95 shadow-sm backdrop-blur-xl" : "bg-transparent"}`}>
    <div className="container-x flex h-[5.2rem] items-center justify-between gap-5">
      <Logo locale={locale} inverse={inverse} />
      <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
        {nav.map((item) => <Link key={item.href} href={localizedPath(locale, item.href)} className={`flex min-h-11 items-center py-2 text-[.82rem] font-bold ${inverse ? "text-white/80 hover:text-copper-light" : "text-ink/80 hover:text-copper-dark"}`}>{item.label}</Link>)}
      </nav>
      <div className="hidden items-center gap-3 lg:flex">
        <Link href={localizedPath(other, switched)} hrefLang={other} prefetch={false} aria-label={`${other.toUpperCase()} — ${other === "fr" ? "Passer au français" : "Switch to English"}`} className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3 py-2 text-xs font-extrabold ${inverse ? "border-white/25 text-white" : "border-ink/15 text-ink"}`}>{other.toUpperCase()}</Link>
        <a href="tel:+15068716122" onClick={() => trackEvent("phone_click")} className={`flex min-h-11 items-center gap-2 text-sm font-bold ${inverse ? "text-white" : "text-ink"}`}><Phone size={16} />{siteConfig.contact.phoneDisplay}</a>
        <Link href={localizedPath(locale, "/booking")} onClick={() => trackEvent("cta_estimate_click", { location: "header" })} className="inline-flex min-h-11 items-center rounded-full bg-copper px-5 py-3 text-xs font-extrabold text-white">{m.nav.quote}</Link>
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        <Link href={localizedPath(other, switched)} hrefLang={other} prefetch={false} aria-label={`${other.toUpperCase()} — ${other === "fr" ? "Passer au français" : "Switch to English"}`} className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-3 py-2 text-xs font-extrabold ${inverse && !open ? "border-white/25 text-white" : "border-ink/15 text-ink"}`}>{other.toUpperCase()}</Link>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? (locale === "fr" ? "Fermer le menu" : "Close menu") : (locale === "fr" ? "Ouvrir le menu" : "Open menu")} className={`grid h-11 w-11 place-items-center rounded-full border ${inverse && !open ? "border-white/25 text-white" : "border-ink/15 text-ink"}`}>{open ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div>
    {open && <div id="mobile-menu" className="mobile-menu-enter fixed inset-x-0 top-[5.2rem] h-[calc(100dvh-5.2rem)] overflow-y-auto border-t border-ink/10 bg-paper-light px-6 pb-12 pt-8 lg:hidden">
      <nav className="container-x flex flex-col">
        {nav.map((item, i) => <Link key={item.href} onClick={() => setOpen(false)} href={localizedPath(locale, item.href)} className="mobile-link-enter flex items-center justify-between border-b border-ink/10 py-5 text-2xl font-extrabold" style={{ animationDelay: `${i * 45}ms` }}>{item.label}<span className="text-copper-dark">↗</span></Link>)}
        <div className="mt-8 grid gap-3"><Link onClick={() => { setOpen(false); trackEvent("cta_estimate_click", { location: "mobile-menu" }); }} href={localizedPath(locale, "/booking")} className="rounded-full bg-copper px-6 py-4 text-center font-extrabold text-white">{m.common.estimate}</Link><a href="tel:+15068716122" onClick={() => trackEvent("phone_click")} className="flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-4 font-extrabold"><Phone size={18} />{siteConfig.contact.phoneDisplay}</a></div>
        <p className="mt-8 text-sm text-ink/65">Moncton · Dieppe · Riverview · Halifax<br />New Brunswick + Nova Scotia</p>
      </nav>
    </div>}
  </header>;
}
