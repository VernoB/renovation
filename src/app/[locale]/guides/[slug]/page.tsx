import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guides, getGuide } from "@/config/guides";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { GuideArticlePage } from "@/components/sections/GuideArticlePage";
import { siteConfig } from "@/config/site";

export function generateStaticParams() { return guides.map((guide) => ({ slug: guide.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const guide = getGuide(slug);
  if (!guide) return { metadataBase: siteConfig.url };
  return pageMetadata({ locale, path: `/guides/${slug}`, title: guide.title[locale], description: guide.excerpt[locale] });
}
export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const guide = getGuide(slug);
  if (!guide) notFound();
  const path = `/${locale}/guides/${slug}`;
  const articleLd = {
    "@context": "https://schema.org", "@type": "Article",
    headline: guide.title[locale], description: guide.excerpt[locale],
    datePublished: guide.publishedAt, dateModified: guide.publishedAt,
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    author: { "@type": "Organization", name: "Phaneroo Group Inc." },
    publisher: { "@type": "Organization", name: "Phaneroo Group Inc." },
    mainEntityOfPage: { "@type": "WebPage", "@id": path },
  };
  return <main id="main-content">
    <JsonLd data={[articleLd, breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: "Guides", path: `/${locale}/guides` }, { name: guide.title[locale], path }])]} />
    <GuideArticlePage locale={locale} guide={guide} />
  </main>;
}