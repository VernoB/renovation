import type { Locale } from "@/types/content";
import { getMessages } from "@/messages";
import { getProjectPhoto, publishedProjects } from "@/config/projects";
import { services } from "@/config/services";
import { localizedPath } from "@/messages";
import Link from "next/link";
import { Languages, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { guides } from "@/config/guides";
import { Hero } from "./Hero";
import { ServicesSection, LocationsSection, ContractorsBand, CtaBand } from "./HomeSections";
import { FaqSection, ServiceLinks, ProcessSection, homeFaqs } from "./HomeParts";
import { ProjectGallery } from "@/components/ui/BeforeAfterSlider";
import { FeaturedProjectPhoto } from "@/components/ui/ProjectPhoto";
import { ReviewsSection } from "@/components/reviews/ReviewsSection";
import { Reveal } from "@/animations/Reveal";
import { JsonLd, localBusinessJsonLd, faqJsonLd } from "@/lib/seo";

export function HomePage({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <>
    <JsonLd data={[localBusinessJsonLd(locale), faqJsonLd(homeFaqs(locale))]} />
    <Hero locale={locale} />
    <section className="border-b border-ink/10 bg-paper-light"><div className="container-x grid gap-6 py-8 sm:grid-cols-3">{[
      { icon: Languages, title: m.trust.bilingual },
      { icon: MapPin, title: m.trust.local },
      { icon: ShieldCheck, title: m.trust.certified },
    ].map((item) => <div key={item.title} className="flex items-center gap-3 text-sm font-bold"><item.icon className="h-5 w-5 shrink-0 text-copper" strokeWidth={1.6} />{item.title}</div>)}</div></section>
    <Reveal><ServicesSection locale={locale} /></Reveal>
    <Reveal><ProjectGallery projects={publishedProjects} locale={locale} /></Reveal>
    <Reveal><ProcessSection locale={locale} /></Reveal>
    <ContractorsBand locale={locale} />
    <Reveal><ReviewsSection locale={locale} /></Reveal>
    <FaqSection locale={locale} />
    <ServiceLinks locale={locale} />
    <CtaBand locale={locale} />
  </>;
}

export function ServicesIndexPage({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const cabinetPhoto = getProjectPhoto("cabinet-assembly");
  const doorPhoto = getProjectPhoto("laser-door");
  const sinkPhoto = getProjectPhoto("sink-detail");
  return <>
    <section className="hero-grain architectural-grid bg-ink pb-16 pt-14 text-white sm:pb-24 sm:pt-20"><div className="container-x"><p className="eyebrow mb-6 text-copper">{m.services.eyebrow}</p><h1 className="display max-w-4xl text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">{m.services.title}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">{m.services.body}</p></div></section>
    <section className="section-y bg-paper-light"><div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map((service, i) => <Link key={service.slug} href={localizedPath(locale, `/services/${service.slug}`)} className="service-card group flex min-h-72 flex-col rounded-2xl border border-ink/10 bg-white p-8"><span className="text-xs font-bold tracking-widest text-copper-dark">0{i + 1}</span><h2 className="mt-8 text-2xl font-extrabold tracking-tight">{service.title[locale]}</h2><p className="mt-4 text-sm leading-7 text-ink/70">{service.short[locale]}</p><span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-copper-dark">{m.services.view}<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></span></Link>)}</div></section>
    <section className="section-y bg-paper"><div className="container-x">
      <p className="eyebrow mb-5 text-copper-dark">{m.gallery.craftEyebrow}</p>
      <h2 className="display max-w-3xl text-4xl leading-tight sm:text-5xl">{locale === "fr" ? "Armoires de cuisine et rénovation de sous-sol, en photos réelles." : "Kitchen cabinets and basement renovation, in real photos."}</h2>
      <p className="mt-5 max-w-2xl leading-8 text-ink/70">{m.gallery.craftBody}</p>
      <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
        {cabinetPhoto && <FeaturedProjectPhoto photo={cabinetPhoto} locale={locale} sizes="(max-width: 768px) 100vw, 50vw" />}
        {doorPhoto && <FeaturedProjectPhoto photo={doorPhoto} locale={locale} sizes="(max-width: 768px) 100vw, 50vw" />}
        {sinkPhoto && <div className="md:col-span-2"><FeaturedProjectPhoto photo={sinkPhoto} locale={locale} sizes="(max-width: 768px) 100vw, 100vw" /></div>}
      </div>
    </div></section>
    <CtaBand locale={locale} />
  </>;
}

export function LocationsIndexPage({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <>
    <section className="hero-grain architectural-grid bg-ink pb-16 pt-14 text-white sm:pb-24 sm:pt-20"><div className="container-x"><p className="eyebrow mb-6 text-copper">{m.areas.eyebrow}</p><h1 className="display max-w-4xl text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">{m.areas.title}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">{m.areas.body}</p></div></section>
    <LocationsSection locale={locale} />
    <CtaBand locale={locale} />
  </>;
}

export function GuidesIndexPage({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return <>
    <section className="hero-grain architectural-grid bg-ink pb-16 pt-14 text-white sm:pb-24 sm:pt-20"><div className="container-x"><p className="eyebrow mb-6 text-copper">{fr ? "Guides locaux" : "Local guides"}</p><h1 className="display max-w-4xl text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">{fr ? "Planifier avec de meilleures questions." : "Plan with better questions."}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">{fr ? "Des repères pratiques pour les propriétaires, gestionnaires et équipes de projet au Nouveau-Brunswick et en Nouvelle-Écosse." : "Practical guidance for homeowners, property managers and project teams in New Brunswick and Nova Scotia."}</p></div></section>
    <section className="section-y bg-paper-light"><div className="container-x grid gap-6 md:grid-cols-3">{guides.map((guide) => <Link key={guide.slug} href={localizedPath(locale, `/guides/${guide.slug}`)} className="service-card group flex flex-col rounded-2xl border border-ink/10 bg-white p-8"><p className="text-xs font-bold uppercase tracking-widest text-copper-dark">{guide.readingMinutes} min · {new Date(guide.publishedAt).getFullYear()}</p><h2 className="mt-6 text-2xl font-extrabold leading-tight tracking-tight">{guide.title[locale]}</h2><p className="mt-4 flex-1 text-sm leading-7 text-ink/70">{guide.excerpt[locale]}</p><span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-copper-dark">{fr ? "Lire le guide" : "Read guide"}<ArrowRight size={16} /></span></Link>)}</div></section>
    <CtaBand locale={locale} />
  </>;
}
