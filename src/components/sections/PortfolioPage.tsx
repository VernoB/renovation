import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { publishedProjects, projectPhotos } from "@/config/projects";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { FeaturedProjectPhoto } from "@/components/ui/ProjectPhoto";
import { ButtonLink, CallButton, EstimateButton, PageHero } from "@/components/ui";
import { CtaBand } from "@/components/sections/HomeSections";
import { siteConfig } from "@/config/site";
import { TrackClick } from "@/components/analytics/TrackClick";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const craftPhotos = projectPhotos.filter((photo) => photo.id !== "drywall-kitchen");

  return <>
    <PageHero eyebrow={m.portfolio.eyebrow} title={m.portfolio.title} body={m.portfolio.body}>
      <EstimateButton locale={locale} label={m.common.estimate} />
      <CallButton label={siteConfig.contact.phoneDisplay} dark />
    </PageHero>

    <section className="section-y bg-paper" aria-labelledby="portfolio-before-after">
      <div className="container-x">
        <p className="eyebrow mb-5 text-copper-dark">{m.gallery.eyebrow}</p>
        <h2 id="portfolio-before-after" className="display max-w-3xl text-4xl leading-tight sm:text-5xl">{m.portfolio.beforeAfter}</h2>
        <div className="mt-14 grid gap-14">
          {publishedProjects.map((project, index) => <article key={project.id} className={`grid items-center gap-8 lg:grid-cols-2 ${index % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
            <BeforeAfterSlider project={project} locale={locale} />
            <div>
              <span className="inline-flex rounded-full border border-ink/10 bg-white px-3 py-1 text-[.62rem] font-bold uppercase tracking-wider text-ink/70">{project.serviceLabel[locale]}</span>
              <h3 className="display mt-4 text-3xl leading-tight sm:text-4xl">{project.title[locale]}</h3>
              <p className="mt-2 text-sm font-semibold text-ink/65">{m.portfolio.location}</p>
              <p className="mt-4 text-base leading-8 text-ink/70">{project.summary[locale]}</p>
              <Link href={localizedPath(locale, `/booking?service=${project.service}`)} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-extrabold text-white">{m.gallery.similar}<ArrowRight size={16} /></Link>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section-y bg-paper-light" aria-labelledby="portfolio-craft">
      <div className="container-x">
        <p className="eyebrow mb-5 text-copper-dark">{m.gallery.craftEyebrow}</p>
        <h2 id="portfolio-craft" className="display max-w-3xl text-4xl leading-tight sm:text-5xl">{m.portfolio.craft}</h2>
        <p className="mt-4 max-w-2xl leading-8 text-ink/70">{m.portfolio.craftBody}</p>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2">
          {craftPhotos.map((photo, index) => <FeaturedProjectPhoto key={photo.id} photo={photo} locale={locale} sizes={index === craftPhotos.length - 1 ? "(max-width: 768px) 100vw, 100vw" : "(max-width: 768px) 100vw, 50vw"} className={index === craftPhotos.length - 1 ? "md:col-span-2" : ""} />)}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl border-l-2 border-copper pl-5 text-sm leading-7 text-ink/70">{m.gallery.note}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={localizedPath(locale, "/booking")}>{m.common.estimate}<ArrowRight size={16} /></ButtonLink>
            <TrackClick event="phone_click" href={`tel:${siteConfig.contact.phoneHref}`} className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/20 px-6 py-3 text-sm font-bold hover:bg-ink hover:text-white">{siteConfig.contact.phoneDisplay}</TrackClick>
          </div>
        </div>
      </div>
    </section>

    <CtaBand locale={locale} />
  </>;
}
