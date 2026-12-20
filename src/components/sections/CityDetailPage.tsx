import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { City, Locale, Service } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { EstimateButton, PageHero, Breadcrumbs } from "@/components/ui";
import { CtaBand } from "./HomeSections";

export function CityDetailPage({ locale, city, services }: { locale: Locale; city: City; services: Service[] }) {
  const m = getMessages(locale);
  const fr = locale === "fr";
  return <>
    <PageHero eyebrow={`${city.provinceName[locale]} · ${fr ? "Secteur desservi" : "Service area"}`} title={fr ? `Rénovation à ${city.name}` : `Renovation in ${city.name}`} body={city.regionNote[locale]}>
      <EstimateButton locale={locale} label={m.common.estimate} />
    </PageHero>
    <section className="section-y bg-paper-light"><div className="container-x">
      <Breadcrumbs items={[{ label: m.common.breadcrumbHome, href: localizedPath(locale) }, { label: m.nav.locations, href: localizedPath(locale, "/locations") }, { label: city.name }]} />
      <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start">
        <div><p className="eyebrow mb-5 text-copper-dark">{fr ? "Planification locale" : "Local planning"}</p><h2 className="display text-4xl sm:text-5xl">{fr ? `Des travaux pensés pour ${city.name}.` : `Work planned around ${city.name}.`}</h2><p className="mt-6 leading-8 text-ink/70">{city.context[locale]}</p><p className="mt-5 leading-8 text-ink/70">{fr ? "Chaque projet commence par une portée visible et des hypothèses claires. Les photos aident à préparer la discussion, sans remplacer une évaluation lorsque des conditions cachées doivent être vérifiées." : "Every project starts with a visible scope and clear assumptions. Photos help prepare the discussion, but do not replace an assessment when concealed conditions need to be checked."}</p></div>
        <div className="grid gap-4 sm:grid-cols-2">{services.map((service) => <Link key={service.slug} href={localizedPath(locale, `/locations/${city.slug}/${service.slug}`)} className="service-card group rounded-2xl border border-ink/10 bg-white p-6"><h3 className="text-lg font-extrabold leading-snug">{service.title[locale]}</h3><p className="mt-3 text-sm leading-7 text-ink/65">{service.short[locale]}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-copper-dark">{fr ? "Voir le service" : "View service"}<ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span></Link>)}</div>
      </div>
    </div></section>
    <CtaBand locale={locale} />
  </>;
}