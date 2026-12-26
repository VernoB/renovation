import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import type { Guide, Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { Breadcrumbs } from "@/components/ui";
import { CtaBand } from "./HomeSections";

export function GuideArticlePage({ locale, guide }: { locale: Locale; guide: Guide }) {
  const fr = locale === "fr";
  const m = getMessages(locale);
  return <>
    <article>
      <header className="hero-grain architectural-grid bg-ink pb-16 pt-14 text-white sm:pb-24 sm:pt-20"><div className="container-x max-w-5xl">
        <p className="eyebrow mb-6 text-copper-light">{fr ? "Guide local" : "Local guide"} · {guide.readingMinutes} min</p>
        <h1 className="display text-balance text-4xl leading-[1.08] sm:text-6xl">{guide.title[locale]}</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-white/65">{guide.excerpt[locale]}</p>
        <p className="mt-7 flex items-center gap-2 text-xs text-white/70"><Clock size={14} /><time dateTime={guide.publishedAt}>{new Date(`${guide.publishedAt}T12:00:00Z`).toLocaleDateString(fr ? "fr-CA" : "en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time> · Phaneroo Renovation Inc.</p>
      </div></header>
      <div className="bg-paper-light py-14 sm:py-20"><div className="container-x max-w-3xl">
        <Breadcrumbs items={[{ label: m.common.breadcrumbHome, href: localizedPath(locale) }, { label: "Guides", href: localizedPath(locale, "/guides") }, { label: guide.title[locale] }]} />
        <div className="mt-10 grid gap-12">{guide.sections.map((section, index) => <section key={section.heading[locale]}><span className="text-xs font-bold tracking-widest text-copper-dark">0{index + 1}</span><h2 className="display mt-3 text-3xl leading-tight sm:text-4xl">{section.heading[locale]}</h2>{section.paragraphs.map((paragraph, pIndex) => <p key={pIndex} className="mt-5 text-base leading-8 text-ink/70 sm:text-lg">{paragraph[locale]}</p>)}</section>)}</div>
        <aside className="mt-14 rounded-2xl border-l-4 border-copper bg-white p-7"><h2 className="text-xl font-extrabold">{fr ? "Un projet précis en tête?" : "Have a specific project in mind?"}</h2><p className="mt-3 leading-7 text-ink/70">{fr ? "Envoyez des photos et les détails de votre projet pour une discussion préliminaire. Les conditions propres à votre bâtiment peuvent nécessiter une évaluation sur place." : "Send photos and project details for a preliminary discussion. Conditions specific to your building may require an on-site assessment."}</p><Link href={localizedPath(locale, "/booking")} className="mt-6 inline-flex items-center gap-2 font-extrabold text-copper-dark">{m.common.estimate}<ArrowRight size={17} /></Link></aside>
        <Link href={localizedPath(locale, "/guides")} className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-ink/65 hover:text-ink"><ArrowLeft size={16} />{fr ? "Tous les guides" : "All guides"}</Link>
      </div></div>
    </article>
    <CtaBand locale={locale} />
  </>;
}