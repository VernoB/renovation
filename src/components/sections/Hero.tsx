import { MapPin, Languages, ShieldCheck } from "lucide-react";
import type { Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { siteConfig } from "@/config/site";
import { EstimateButton, ButtonLink } from "@/components/ui";

export function Hero({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const fr = locale === "fr";
  return <section className="hero-grain architectural-grid relative -mt-[5.2rem] overflow-hidden bg-ink pb-16 pt-[8.5rem] text-white sm:pb-24 sm:pt-[10rem]">
    <div aria-hidden="true" className="absolute -left-36 top-16 h-[30rem] w-[30rem] rounded-full bg-sage/10 blur-[120px]" />
    <div aria-hidden="true" className="absolute -right-24 bottom-0 h-[26rem] w-[26rem] rounded-full bg-copper/20 blur-[120px]" />
    <div className="container-x relative grid gap-14 lg:grid-cols-[1.12fr_.88fr] lg:items-end">
      <div>
        <p className="hero-enter eyebrow flex items-center gap-3 text-copper-light"><span className="h-px w-10 bg-copper-light" />{m.hero.eyebrow}</p>
        <h1 className="display mt-8 text-[clamp(3.4rem,7.8vw,7.2rem)] leading-[.94] tracking-[-.045em]">{m.hero.title.split("\n").map((line, i) => <span key={i} className="block overflow-hidden pb-2"><span className={`hero-enter block ${i ? "hero-enter-delay-1" : ""}`}>{line}</span></span>)}</h1>
        <div className="hero-line-enter mt-7 h-px max-w-xl bg-gradient-to-r from-copper to-transparent" />
        <p className="hero-enter hero-enter-delay-2 mt-7 max-w-xl text-base leading-8 text-white/65 sm:text-lg">{m.hero.body}</p>
        <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap gap-3"><EstimateButton locale={locale} label={m.hero.primary} /><ButtonLink href={localizedPath(locale, "/booking")} variant="ghost">{m.hero.secondary}</ButtonLink></div>
      </div>
      <div className="hero-panel-enter relative lg:mb-4">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[.055] p-7 backdrop-blur-sm sm:p-9">
          <div className="flex items-start justify-between"><div><p className="eyebrow text-white/70">{fr ? "Secteurs desservis" : "Service areas"}</p><p className="display mt-3 text-4xl">NB <span className="text-copper-light">+</span> NS</p></div><MapPin className="h-8 w-8 text-copper-light" strokeWidth={1.4} /></div>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/10 pt-7 text-sm text-white/70">{siteConfig.serviceAreas.map((area) => <span key={area.name} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-copper" />{area.name}</span>)}</div>
          <div className="mt-8 rounded-xl bg-black/20 p-5"><p className="text-xs font-bold uppercase tracking-widest text-white/70">{fr ? "Communication" : "Communication"}</p><p className="mt-2 flex items-center gap-2 font-bold"><Languages size={18} className="text-copper-light" />English / Français</p></div>
        </div>
        <div className="absolute -bottom-6 -left-4 max-w-[15rem] rounded-2xl bg-copper px-6 py-5 shadow-2xl sm:-left-8"><ShieldCheck className="h-6 w-6" strokeWidth={1.5} /><p className="mt-3 text-xs font-bold leading-6">WHMIS<br />Fall Protection<br />Aerial Lift</p></div>
      </div>
    </div>
    <div className="container-x mt-20 flex items-center gap-4 border-t border-white/10 pt-6 text-xs text-white/70"><span className="h-1.5 w-1.5 rounded-full bg-copper" />{m.hero.proof}</div>
  </section>;
}