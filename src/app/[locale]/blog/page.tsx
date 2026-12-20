import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/sections/BlogPages";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { getBlogPosts } from "@/lib/blog";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({ locale, path: "/blog", title: locale === "fr" ? "Blogue rénovation | Moncton et Halifax" : "Renovation Blog | Moncton & Halifax", description: locale === "fr" ? "Guides pratiques pour planifier une rénovation de sous-sol, la pose d’armoires et une salle de bain à Moncton et Halifax." : "Practical guides for planning a basement renovation, kitchen cabinets and bathroom remodel in Moncton and Halifax." });
}
export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><JsonLd data={breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: locale === "fr" ? "Blogue" : "Blog", path: `/${locale}/blog` }])} /><BlogIndexPage locale={locale} posts={getBlogPosts(locale)} /></main>;
}
