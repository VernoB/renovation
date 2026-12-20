import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { City, Locale, Service } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { EstimateButton, PageHero, Breadcrumbs, FaqList } from "@/components/ui";

export function LocalServicePage({ locale, city, service }: { locale: Locale; city: City; service: Service }) {
  const m = getMessages(locale);
  const fr = locale === "fr";
  const faq = service.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  const related = ["drywall", "painting", "flooring", "trim-carpentry"].filter((slug) => slug !== service.slug).slice(0, 3);
  return <>
    <PageHero eyebrow={`${city.name}, ${city.province} · ${service.title[locale]}`} title={fr ? `${service.title[locale]} à ${city.name}` : `${service.title[locale]} in ${city.name}`} body={`${service.short[locale]} ${city.regionNote[locale]}`}>
      <EstimateButton locale={locale} label={m.common.estimate} />
      <a href="tel:+15068716122" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-ink">{m.common.call}</a>
    </PageHero>
    <section className="section-y bg-paper-light"><div className="container-x">
      <Breadcrumbs items={[{ label: m.common.breadcrumbHome, href: localizedPath(locale) }, { label: city.name, href: localizedPath(locale, `/locations/${city.slug}`) }, { label: service.title[locale] }]} />
      <div className="grid gap-14 lg:grid-cols-[1.1fr_.9fr]">
        <div><p className="eyebrow mb-5 text-copper-dark">{fr ? "Portée locale" : "Local scope"}</p><h2 className="display text-4xl leading-tight sm:text-5xl">{fr ? `Une approche claire pour votre projet à ${city.name}.` : `A clear approach for your ${city.name} project.`}</h2><p className="mt-6 text-lg leading-9 text-ink/65">{service.description[locale]}</p><p className="mt-5 leading-8 text-ink/70">{city.context[locale]}</p>
          <h3 className="mt-10 text-2xl font-extrabold">{fr ? "Ce que nous pouvons examiner" : "What we can review"}</h3><div className="mt-6 grid gap-3">{service.includes[locale].map((item) => <div key={item} className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white p-4"><Check className="mt-0.5 shrink-0 text-copper" size={19} /><span className="font-semibold leading-7">{item}</span></div>)}</div>
        </div>
        <aside className="h-fit rounded-3xl bg-ink p-8 text-white sm:p-10 lg:sticky lg:top-28"><p className="eyebrow text-copper-light">{fr ? "Prochaine étape" : "Next step"}</p><h2 className="display mt-5 text-3xl">{fr ? "Photos + détails = une meilleure première conversation." : "Photos + details = a better first conversation."}</h2><p className="mt-5 text-sm leading-7 text-white/75">{fr ? "Indiquez les dimensions approximatives, l’état des surfaces, les matériaux et les contraintes d’accès. Nous confirmerons ensuite si un appel ou une visite est nécessaire." : "Include approximate dimensions, surface condition, materials and access constraints. We will then confirm whether a call or visit is needed."}</p><Link href={localizedPath(locale, `/booking?service=${service.slug}`)} className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-extrabold text-white">{m.common.estimate}<ArrowRight size={17} /></Link><a href="tel:+15068716122" className="mt-3 flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-bold">{sitePhone}</a><p className="mt-6 text-xs leading-6 text-white/70">{fr ? "Aucun rendez-vous n’est confirmé automatiquement." : "No appointment is automatically confirmed."}</p></aside>
      </div>
    </div></section>
    <section className="section-y bg-paper"><div className="container-x grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow mb-5 text-copper-dark">FAQ</p><h2 className="display text-4xl sm:text-5xl">{fr ? `Questions à ${city.name}` : `Questions in ${city.name}`}</h2></div><FaqList items={faq} /></div></section>
    <section className="bg-paper-light py-16"><div className="container-x"><h2 className="text-2xl font-extrabold">{fr ? `Autres services à ${city.name}` : `Other services in ${city.name}`}</h2><div className="mt-7 grid gap-3 sm:grid-cols-3">{related.map((slug) => <Link key={slug} href={localizedPath(locale, `/locations/${city.slug}/${slug}`)} className="group rounded-xl border border-ink/10 bg-white p-5 font-bold hover:border-copper">{fr ? `${serviceName(slug, locale)} à ${city.name}` : `${serviceName(slug, locale)} in ${city.name}`}<ArrowRight className="mt-3 text-copper transition-transform group-hover:translate-x-1" size={17} /></Link>)}</div></div></section>
  </>;
}

const sitePhone = "(506) 871-6122";
function serviceName(slug: string, locale: Locale) {
  const names: Record<string, Record<Locale, string>> = {
    drywall: { en: "Drywall", fr: "Gypse" }, painting: { en: "Painting", fr: "Peinture" },
    flooring: { en: "Flooring", fr: "Planchers" }, "trim-carpentry": { en: "Trim & finishing", fr: "Moulures et finition" },
  };
  return names[slug]?.[locale] ?? slug;
}