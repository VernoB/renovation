import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import type { Locale, Service } from "@/types/content";
import { cities } from "@/config/locations";
import { getMessages, localizedPath } from "@/messages";
import { EstimateButton, PageHero, FaqList, Breadcrumbs } from "@/components/ui";

export function ServiceDetailPage({ locale, service }: { locale: Locale; service: Service }) {
  const m = getMessages(locale);
  const fr = locale === "fr";
  const faq = service.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  return <>
    <PageHero eyebrow={fr ? "Service de rénovation" : "Renovation service"} title={service.title[locale]} body={service.description[locale]}>
      <EstimateButton locale={locale} label={m.common.estimate} />
      <a href="tel:+15068716122" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-ink">{m.common.call}</a>
    </PageHero>
    <section className="section-y bg-paper-light"><div className="container-x">
      <Breadcrumbs items={[{ label: m.common.breadcrumbHome, href: localizedPath(locale) }, { label: "Services", href: localizedPath(locale, "/services") }, { label: service.title[locale] }]} />
      <div className="grid gap-14 lg:grid-cols-[1fr_.8fr]">
        <div><p className="eyebrow mb-5 text-copper-dark">{fr ? "Ce que la portée peut inclure" : "What the scope can include"}</p><h2 className="display text-4xl sm:text-5xl">{fr ? "Un périmètre clair avant de commencer." : "A clear scope before work begins."}</h2><div className="mt-9 grid gap-3">{service.includes[locale].map((item) => <div key={item} className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white p-5"><Check className="mt-0.5 shrink-0 text-copper" size={20} /><span className="font-semibold leading-7">{item}</span></div>)}</div></div>
        <aside className="h-fit rounded-3xl bg-ink p-8 text-white sm:p-10"><MapPin className="h-8 w-8 text-copper" strokeWidth={1.4} /><h2 className="display mt-6 text-3xl">{fr ? "Disponible dans votre secteur" : "Available in your area"}</h2><p className="mt-4 text-sm leading-7 text-white/75">{fr ? "Choisissez une ville pour voir les détails locaux et les autres services offerts." : "Choose a city to see local details and other available services."}</p><div className="mt-7 grid gap-2">{cities.map((city) => <Link key={city.slug} href={localizedPath(locale, `/locations/${city.slug}/${service.slug}`)} className="group flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/10">{city.name}<span className="text-xs text-white/70">{city.province}</span></Link>)}</div></aside>
      </div>
    </div></section>
    <section className="section-y bg-paper"><div className="container-x grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow mb-5 text-copper-dark">FAQ</p><h2 className="display text-4xl sm:text-5xl">{fr ? "Questions sur ce service" : "Questions about this service"}</h2></div><FaqList items={faq} /></div></section>
    <section className="bg-copper py-16 text-white"><div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h2 className="display text-3xl sm:text-4xl">{fr ? "Décrivez votre projet. Ajoutez vos photos." : "Tell us the scope. Add your photos."}</h2><p className="mt-3 text-white/75">{fr ? "Nous ferons le suivi pour clarifier la prochaine étape." : "We will follow up to clarify the next step."}</p></div><Link href={localizedPath(locale, `/booking?service=${service.slug}`)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-extrabold text-ink">{m.common.estimate}<ArrowRight size={17} /></Link></div></section>
  </>;
}