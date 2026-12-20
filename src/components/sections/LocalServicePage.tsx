import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { City, Locale, Service } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { EstimateButton, PageHero, Breadcrumbs, FaqList } from "@/components/ui";
import { localServiceFaqs, localServiceNarrative } from "@/config/local-content";
import { serviceMap } from "@/config/services";
import { localServicePath } from "@/lib/paths";
import { publishedProjects, getProjectPhoto } from "@/config/projects";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { FeaturedProjectPhoto } from "@/components/ui/ProjectPhoto";

export function LocalServicePage({ locale, city, service }: { locale: Locale; city: City; service: Service }) {
  const m = getMessages(locale);
  const fr = locale === "fr";
  const faq = localServiceFaqs(city, service, locale);
  const narrative = localServiceNarrative(city, service, locale);
  const related = service.related.slice(0, 3);
  const relatedProjects = publishedProjects.filter((project) => service.projectIds.includes(project.id));
  const photos = service.photoIds.slice(0, 2).map((id) => getProjectPhoto(id)).filter((photo) => photo !== undefined);
  const pairLeadPhoto = relatedProjects.length === 1 && photos.length > 0;
  const galleryPhotos = pairLeadPhoto ? photos.slice(1) : photos;
  return <>
    <PageHero eyebrow={`${city.name}, ${city.province} · ${service.title[locale]}`} title={fr ? `${service.title[locale]} à ${city.name}` : `${service.title[locale]} in ${city.name}`} body={`${service.short[locale]} ${city.regionNote[locale]}`}>
      <EstimateButton locale={locale} label={m.common.estimate} />
      <a href="tel:+15068716122" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-ink">{m.common.call}</a>
    </PageHero>
    <section className="section-y bg-paper-light"><div className="container-x">
      <Breadcrumbs items={[{ label: m.common.breadcrumbHome, href: localizedPath(locale) }, { label: city.name, href: localizedPath(locale, `/locations/${city.slug}`) }, { label: service.title[locale] }]} />
      {pairLeadPhoto && relatedProjects[0] && photos[0] && <div className="mb-14 grid items-start gap-8 lg:grid-cols-2"><article><BeforeAfterSlider project={relatedProjects[0]} locale={locale} /><h2 className="mt-5 text-xl font-extrabold tracking-tight">{relatedProjects[0].title[locale]}</h2><p className="mt-2 text-sm leading-7 text-ink/70">{relatedProjects[0].summary[locale]}</p></article><FeaturedProjectPhoto photo={photos[0]} locale={locale} sizes="(max-width: 1024px) 100vw, 50vw" /></div>}
      {!pairLeadPhoto && relatedProjects.length > 0 && <div className={`mb-14 grid gap-8 ${relatedProjects.length > 1 ? "lg:grid-cols-2" : ""}`}>{relatedProjects.map((project) => <article key={project.id}><BeforeAfterSlider project={project} locale={locale} /><h2 className="mt-5 text-xl font-extrabold tracking-tight">{project.title[locale]}</h2><p className="mt-2 text-sm leading-7 text-ink/70">{project.summary[locale]}</p></article>)}</div>}
      {galleryPhotos.length > 0 && relatedProjects.length === 0 && <div className={`mb-14 grid items-start gap-6 ${galleryPhotos.length > 1 ? "md:grid-cols-2" : "max-w-2xl"}`}>{galleryPhotos.map((photo) => <FeaturedProjectPhoto key={photo.id} photo={photo} locale={locale} />)}</div>}
      {galleryPhotos.length > 0 && pairLeadPhoto && <div className={`mb-14 grid items-start gap-6 ${galleryPhotos.length > 1 ? "md:grid-cols-2" : "max-w-2xl"}`}>{galleryPhotos.map((photo) => <FeaturedProjectPhoto key={photo.id} photo={photo} locale={locale} />)}</div>}
      <div className="grid gap-14 lg:grid-cols-[1.1fr_.9fr]">
        <div><p className="eyebrow mb-5 text-copper-dark">{fr ? "Portée locale" : "Local scope"}</p><h2 className="display text-4xl leading-tight sm:text-5xl">{fr ? `Une approche claire pour votre projet à ${city.name}.` : `A clear approach for your ${city.name} project.`}</h2><p className="mt-6 text-lg leading-9 text-ink/65">{narrative.lead}</p><p className="mt-5 leading-8 text-ink/70">{narrative.housing}</p><p className="mt-5 leading-8 text-ink/70">{narrative.planning}</p>
          <h3 className="mt-10 text-2xl font-extrabold">{fr ? "Ce que nous pouvons examiner" : "What we can review"}</h3><div className="mt-6 grid gap-3">{service.includes[locale].map((item) => <div key={item} className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white p-4"><Check className="mt-0.5 shrink-0 text-copper" size={19} /><span className="font-semibold leading-7">{item}</span></div>)}</div>
        </div>
        <aside className="h-fit rounded-3xl bg-ink p-8 text-white sm:p-10 lg:sticky lg:top-28"><p className="eyebrow text-copper-light">{fr ? "Prochaine étape" : "Next step"}</p><h2 className="display mt-5 text-3xl">{fr ? "Photos + détails = une meilleure première conversation." : "Photos + details = a better first conversation."}</h2><p className="mt-5 text-sm leading-7 text-white/75">{fr ? "Indiquez les dimensions approximatives, l’état des surfaces, les matériaux et les contraintes d’accès. Nous confirmerons ensuite si un appel ou une visite est nécessaire." : "Include approximate dimensions, surface condition, materials and access constraints. We will then confirm whether a call or visit is needed."}</p><Link href={localizedPath(locale, `/booking?service=${service.slug}`)} className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-extrabold text-white">{m.common.estimate}<ArrowRight size={17} /></Link><a href="tel:+15068716122" className="mt-3 flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-bold">(506) 871-6122</a><p className="mt-6 text-xs leading-6 text-white/70">{fr ? "Aucun rendez-vous n’est confirmé automatiquement." : "No appointment is automatically confirmed."}</p></aside>
      </div>
    </div></section>
    <section className="section-y bg-paper"><div className="container-x grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow mb-5 text-copper-dark">FAQ</p><h2 className="display text-4xl sm:text-5xl">{fr ? `Questions à ${city.name}` : `Questions in ${city.name}`}</h2></div><FaqList items={faq} /></div></section>
    <section className="bg-paper-light py-16"><div className="container-x"><h2 className="text-2xl font-extrabold">{fr ? `Autres services à ${city.name}` : `Other services in ${city.name}`}</h2><div className="mt-7 grid gap-3 sm:grid-cols-3">{related.map((slug) => { const relatedService = serviceMap[slug]; return <Link key={slug} href={localServicePath(locale, city.slug, relatedService)} className="group rounded-xl border border-ink/10 bg-white p-5 font-bold hover:border-copper">{fr ? `${relatedService.title.fr} à ${city.name}` : `${relatedService.title.en} in ${city.name}`}<ArrowRight className="mt-3 text-copper transition-transform group-hover:translate-x-1" size={17} /></Link>; })}</div></div></section>
  </>;
}
