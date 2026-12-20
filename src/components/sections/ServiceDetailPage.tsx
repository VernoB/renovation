import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import type { Locale, Service } from "@/types/content";
import { cities } from "@/config/locations";
import { getProjectPhoto, publishedProjects } from "@/config/projects";
import { getMessages, localizedPath } from "@/messages";
import { serviceMap } from "@/config/services";
import { EstimateButton, PageHero, FaqList, Breadcrumbs } from "@/components/ui";
import { FeaturedProjectPhoto } from "@/components/ui/ProjectPhoto";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { localServicePath, servicePath } from "@/lib/paths";

export function ServiceDetailPage({ locale, service }: { locale: Locale; service: Service }) {
  const m = getMessages(locale);
  const fr = locale === "fr";
  const faq = service.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  const photos = service.photoIds.map((id) => getProjectPhoto(id)).filter((photo) => photo !== undefined);
  const relatedProjects = publishedProjects.filter((project) => service.projectIds.includes(project.id));
  const pairLeadPhoto = relatedProjects.length === 1 && photos.length > 0;
  const galleryPhotos = pairLeadPhoto ? photos.slice(1) : photos;
  return <>
    <PageHero eyebrow={fr ? "Service de rénovation" : "Renovation service"} title={service.title[locale]} body={service.description[locale]}>
      <EstimateButton locale={locale} label={m.common.estimate} />
      <a href="tel:+15068716122" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-ink">{m.common.call}</a>
    </PageHero>
    <section className="section-y bg-paper-light"><div className="container-x">
      <Breadcrumbs items={[{ label: m.common.breadcrumbHome, href: localizedPath(locale) }, { label: "Services", href: localizedPath(locale, "/services") }, { label: service.title[locale] }]} />
      {pairLeadPhoto && relatedProjects[0] && photos[0] && <div className="mb-14 grid items-start gap-8 lg:grid-cols-2"><article><BeforeAfterSlider project={relatedProjects[0]} locale={locale} /><h2 className="mt-5 text-xl font-extrabold tracking-tight">{relatedProjects[0].title[locale]}</h2><p className="mt-2 text-sm leading-7 text-ink/70">{relatedProjects[0].summary[locale]}</p></article><FeaturedProjectPhoto photo={photos[0]} locale={locale} sizes="(max-width: 1024px) 100vw, 50vw" /></div>}
      {!pairLeadPhoto && relatedProjects.length > 0 && <div className={`mb-14 grid gap-8 ${relatedProjects.length > 1 ? "lg:grid-cols-2" : ""}`}>{relatedProjects.map((project) => <article key={project.id}><BeforeAfterSlider project={project} locale={locale} /><h2 className="mt-5 text-xl font-extrabold tracking-tight">{project.title[locale]}</h2><p className="mt-2 text-sm leading-7 text-ink/70">{project.summary[locale]}</p></article>)}</div>}
      {galleryPhotos.length > 0 && <div className={`mb-14 grid items-start gap-6 ${galleryPhotos.length > 1 ? "md:grid-cols-2" : ""}`}>{galleryPhotos.map((photo, index) => <div key={photo.id} className={galleryPhotos.length > 1 && galleryPhotos.length % 2 === 1 && index === galleryPhotos.length - 1 ? "md:col-span-2" : undefined}><FeaturedProjectPhoto photo={photo} locale={locale} sizes={galleryPhotos.length > 1 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 80rem"} /></div>)}</div>}
      <div className="grid gap-14 lg:grid-cols-[1fr_.8fr]">
        <div><p className="eyebrow mb-5 text-copper-dark">{fr ? "Ce que la portée peut inclure" : "What the scope can include"}</p><h2 className="display text-4xl sm:text-5xl">{fr ? "Un périmètre clair avant de commencer." : "A clear scope before work begins."}</h2><div className="mt-9 grid gap-3">{service.includes[locale].map((item) => <div key={item} className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white p-5"><Check className="mt-0.5 shrink-0 text-copper" size={20} /><span className="font-semibold leading-7">{item}</span></div>)}</div>
          {service.related.length > 0 && <div className="mt-12"><h3 className="text-xl font-extrabold">{fr ? "Services connexes" : "Related services"}</h3><div className="mt-4 flex flex-wrap gap-3">{service.related.map((slug) => { const related = serviceMap[slug]; return <Link key={slug} href={servicePath(locale, related)} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-bold hover:border-copper">{related.title[locale]}</Link>; })}</div></div>}
        </div>
        <aside className="h-fit rounded-3xl bg-ink p-8 text-white sm:p-10"><MapPin className="h-8 w-8 text-copper" strokeWidth={1.4} /><h2 className="display mt-6 text-3xl">{fr ? "Disponible dans votre secteur" : "Available in your area"}</h2><p className="mt-4 text-sm leading-7 text-white/75">{fr ? "Choisissez une ville pour voir les détails locaux et les autres services offerts." : "Choose a city to see local details and other available services."}</p><div className="mt-7 grid gap-2">{cities.map((city) => <Link key={city.slug} href={localServicePath(locale, city.slug, service)} className="group flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/10">{city.name}<span className="text-xs text-white/70">{city.province}</span></Link>)}</div></aside>
      </div>
    </div></section>
    <section className="section-y bg-paper"><div className="container-x grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow mb-5 text-copper-dark">FAQ</p><h2 className="display text-4xl sm:text-5xl">{fr ? "Questions sur ce service" : "Questions about this service"}</h2></div><FaqList items={faq} /></div></section>
    <section className="bg-copper py-16 text-white"><div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h2 className="display text-3xl sm:text-4xl">{fr ? "Décrivez votre projet. Ajoutez vos photos." : "Tell us the scope. Add your photos."}</h2><p className="mt-3 text-white/75">{fr ? "Nous ferons le suivi pour clarifier la prochaine étape." : "We will follow up to clarify the next step."}</p></div><Link href={localizedPath(locale, `/booking?service=${service.slug}`)} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-extrabold text-ink">{m.gallery.similar}<ArrowRight size={17} /></Link></div></section>
  </>;
}
