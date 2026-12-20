import Link from "next/link";
import { services } from "@/config/services";
import { cities } from "@/config/locations";
import { getMessages, localizedPath } from "@/messages";
import type { Locale } from "@/types/content";
import { EstimateButton, ButtonLink } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { TrackClick } from "@/components/analytics/TrackClick";

const icons: Record<string, string> = {
  "basement-renovation": "M4 20V10l8-6 8 6v10 M8 20v-6h8v6 M4 10h16",
  "kitchen-cabinet-installation": "M4 4h16v7H4z M4 13h7v7H4z M13 13h7v7h-7z",
  "bathroom-renovation": "M5 12h14v3a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5v-3z M8 12V7a2 2 0 0 1 4 0",
  drywall: "M4 4h16v16H4z M4 12h16 M12 4v16",
  painting: "M4 5h16v6H4z M8 11v4 M7 15h2v5H7z M17 11v8",
  flooring: "M3 6h18 M3 12h18 M3 18h18 M8 6v6 M16 12v6",
  "trim-carpentry": "M4 20V8l8-4 8 4v12 M8 20v-8h8v8 M3 20h18",
  "renovation-turnovers": "M3 11l9-8 9 8 M5 10v10h14V10 M9 20v-6h6v6",
  "gc-commercial": "M4 21V7l8-4 8 4v14 M8 9h2 M14 9h2 M8 13h2 M14 13h2 M9 21v-4h6v4",
};

export function ServicesSection({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <section className="section-y bg-paper-light" aria-labelledby="services-title"><div className="container-x">
    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
      <div className="max-w-3xl"><p className="eyebrow mb-5 text-copper-dark">{m.services.eyebrow}</p><h2 id="services-title" className="display text-balance text-4xl leading-[1.06] sm:text-5xl lg:text-[3.65rem]">{m.services.title}</h2></div>
      <p className="max-w-md leading-8 text-ink/70">{m.services.body}</p>
    </div>
    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => <Link href={localizedPath(locale, `/services/${service.slugs[locale]}`)} key={service.slug} className="service-card group flex min-h-72 flex-col rounded-2xl border border-ink/10 bg-white p-7">
        <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-white group-hover:bg-copper"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[service.slug]} /></svg></span><span className="text-xs font-bold tracking-widest text-ink/70">{String(index + 1).padStart(2, "0")}</span></div>
        <h3 className="mt-8 text-xl font-extrabold tracking-tight">{service.title[locale]}</h3>
        <p className="mt-3 text-sm leading-7 text-ink/70">{service.short[locale]}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-copper-dark">{m.services.view}<span className="transition-transform group-hover:translate-x-1">→</span></span>
      </Link>)}
    </div>
  </div></section>;
}

export function LocationsSection({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <section className="section-y bg-ink text-white" aria-labelledby="areas-title"><div className="container-x grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
    <div><p className="eyebrow mb-5 text-copper-light">{m.areas.eyebrow}</p><h2 id="areas-title" className="display text-4xl leading-[1.06] sm:text-5xl">{m.areas.title}</h2><p className="mt-6 max-w-lg leading-8 text-white/75">{m.areas.body}</p><div className="mt-8"><EstimateButton locale={locale} label={m.common.estimate} /></div></div>
    <div className="grid gap-5 sm:grid-cols-2">
      {(["NB", "NS"] as const).map((province) => <div key={province} className="rounded-2xl border border-white/10 bg-white/[.035] p-6 sm:p-8">
        <p className="eyebrow text-white/70">{province === "NB" ? m.areas.nb : m.areas.ns}</p>
        <div className="mt-6 grid gap-2">{cities.filter((city) => city.province === province).map((city) => <Link key={city.slug} href={localizedPath(locale, `/locations/${city.slug}`)} className="group flex items-center justify-between rounded-xl px-3 py-3 hover:bg-white/10"><span className="font-semibold">{city.name}</span><span className="text-copper-light">↗</span></Link>)}</div>
      </div>)}
    </div>
  </div></section>;
}
export function ContractorsBand({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <section className="bg-copper-dark text-white"><div className="container-x grid gap-10 py-16 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:py-20">
    <div><p className="eyebrow mb-5 text-white">{m.contractors.eyebrow}</p><h2 className="display text-4xl leading-tight sm:text-5xl">{m.contractors.title}</h2><p className="mt-5 max-w-2xl leading-8 text-white">{m.contractors.body}</p></div>
    <div className="flex flex-col gap-3 sm:flex-row lg:justify-end"><ButtonLink href={localizedPath(locale, "/contractors")} variant="light">{m.contractors.cta}</ButtonLink><a href={`mailto:${siteConfig.contact.email}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-bold hover:bg-white/10">{m.contractors.email}</a></div>
  </div></section>;
}

export function CtaBand({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <section className="section-y bg-paper"><div className="container-x"><div className="hero-grain relative overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-white sm:px-12 sm:py-20 lg:px-20">
    <div aria-hidden="true" className="absolute -right-20 -top-28 h-96 w-96 rounded-full border-[60px] border-copper/20" />
    <div className="relative max-w-3xl"><h2 className="display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">{m.cta.title}</h2><p className="mt-6 max-w-xl leading-8 text-white/65 sm:text-lg">{m.cta.body}</p><div className="mt-9 flex flex-wrap gap-3"><EstimateButton locale={locale} label={m.common.estimate} /><TrackClick event="phone_click" href="tel:+15068716122" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-bold hover:bg-white hover:text-ink">{m.cta.secondary}</TrackClick></div></div>
  </div></div></section>;
}