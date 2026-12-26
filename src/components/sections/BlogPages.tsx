import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import type { BlogPost, Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { Breadcrumbs, FaqList } from "@/components/ui";
import { CtaBand } from "./HomeSections";
import { renderMarkdown } from "@/lib/markdown";
import { getService } from "@/config/services";
import { servicePath } from "@/lib/paths";

export function BlogIndexPage({ locale, posts }: { locale: Locale; posts: BlogPost[] }) {
  const fr = locale === "fr";
  return <>
    <section className="hero-grain architectural-grid bg-ink pb-16 pt-14 text-white sm:pb-24 sm:pt-20"><div className="container-x"><p className="eyebrow mb-6 text-copper-light">{fr ? "Blogue" : "Blog"}</p><h1 className="display max-w-4xl text-5xl leading-[1.03] sm:text-6xl lg:text-7xl">{fr ? "Des guides pratiques pour planifier les travaux." : "Practical guides for planning the work."}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">{fr ? "Conseils pour les propriétaires à Moncton, Dieppe, Riverview, au Nouveau-Brunswick et à Halifax, en Nouvelle-Écosse." : "Homeowner guidance for Moncton, Dieppe, Riverview, New Brunswick and Halifax, Nova Scotia."}</p></div></section>
    <section className="section-y bg-paper-light"><div className="container-x grid gap-6 md:grid-cols-2">{posts.map((post) => <Link key={post.slug} href={localizedPath(locale, `/blog/${post.slug}`)} className="service-card group flex flex-col rounded-2xl border border-ink/10 bg-white p-8"><p className="text-xs font-bold uppercase tracking-widest text-copper-dark">{post.category} · {post.readingTime}</p><h2 className="mt-6 text-2xl font-extrabold leading-tight tracking-tight">{post.title}</h2><p className="mt-4 flex-1 text-sm leading-7 text-ink/70">{post.description}</p><span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-copper-dark">{fr ? "Lire l’article" : "Read article"}<ArrowRight size={16} /></span></Link>)}</div></section>
    <CtaBand locale={locale} />
  </>;
}

export function BlogArticlePage({ locale, post }: { locale: Locale; post: BlogPost }) {
  const fr = locale === "fr";
  const m = getMessages(locale);
  const basement = getService("basement-renovation");
  const cabinets = getService("kitchen-cabinet-installation");
  const bathroom = getService("bathroom-renovation");
  return <>
    <article>
      <header className="hero-grain architectural-grid bg-ink pb-16 pt-14 text-white sm:pb-24 sm:pt-20"><div className="container-x max-w-5xl">
        <p className="eyebrow mb-6 text-copper-light">{post.category} · {post.readingTime}</p>
        <h1 className="display text-balance text-4xl leading-[1.08] sm:text-6xl">{post.title}</h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-white/70">{post.description}</p>
        <p className="mt-7 flex items-center gap-2 text-xs text-white/70"><Clock size={14} /><time dateTime={post.date}>{new Date(`${post.date}T12:00:00Z`).toLocaleDateString(fr ? "fr-CA" : "en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time> · Phaneroo Renovation Inc.</p>
      </div></header>
      <div className="bg-paper-light py-14 sm:py-20"><div className="container-x max-w-3xl">
        <Breadcrumbs items={[{ label: m.common.breadcrumbHome, href: localizedPath(locale) }, { label: m.nav.blog, href: localizedPath(locale, "/blog") }, { label: post.title }]} />
        <div className="blog-prose mt-10" dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />
        {post.faqs.length > 0 && <section className="mt-14"><h2 className="display text-3xl">{fr ? "Questions fréquentes" : "Frequently asked questions"}</h2><div className="mt-6"><FaqList items={post.faqs} /></div></section>}
        <aside className="mt-14 rounded-2xl border-l-4 border-copper bg-white p-7">
          <h2 className="text-xl font-extrabold">{fr ? "Prêt à décrire votre projet?" : "Ready to describe your project?"}</h2>
          <p className="mt-3 leading-7 text-ink/70">{fr ? "Envoyez la ville, les pièces concernées et quelques photos. Nous ferons le suivi pour clarifier la prochaine étape." : "Send the city, rooms involved and a few photos. We will follow up to clarify the next step."}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={localizedPath(locale, "/booking")} className="inline-flex items-center gap-2 font-extrabold text-copper-dark">{m.common.estimate}<ArrowRight size={17} /></Link>
            {basement && <Link href={servicePath(locale, basement)} className="text-sm font-bold text-ink/70 hover:text-copper-dark">{basement.title[locale]}</Link>}
            {cabinets && <Link href={servicePath(locale, cabinets)} className="text-sm font-bold text-ink/70 hover:text-copper-dark">{cabinets.title[locale]}</Link>}
            {bathroom && <Link href={servicePath(locale, bathroom)} className="text-sm font-bold text-ink/70 hover:text-copper-dark">{bathroom.title[locale]}</Link>}
          </div>
        </aside>
        <Link href={localizedPath(locale, "/blog")} className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-ink/65 hover:text-ink"><ArrowLeft size={16} />{fr ? "Tous les articles" : "All articles"}</Link>
      </div></div>
    </article>
    <CtaBand locale={locale} />
  </>;
}
