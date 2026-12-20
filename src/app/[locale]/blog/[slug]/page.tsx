import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogStaticParams, getBlogPost } from "@/lib/blog";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata, JsonLd, breadcrumbJsonLd, faqJsonLd, articleJsonLd } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { BlogArticlePage } from "@/components/sections/BlogPages";
import type { Locale } from "@/types/content";

export function generateStaticParams() {
  return [...blogStaticParams("en"), ...blogStaticParams("fr")].filter((item, index, list) => list.findIndex((entry) => entry.slug === item.slug) === index);
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const post = getBlogPost(locale, slug);
  if (!post) return { metadataBase: siteConfig.url };
  const other = locale === "fr" ? getBlogPost("en", slug) ?? getBlogPost("en", post.slug) : getBlogPost("fr", slug) ?? getBlogPost("fr", post.slug);
  const enSlug = locale === "en" ? post.slug : other?.slug ?? post.slug;
  const frSlug = locale === "fr" ? post.slug : other?.slug ?? post.slug;
  return pageMetadata({
    locale,
    localizedPaths: { en: `/blog/${enSlug}`, fr: `/blog/${frSlug}` },
    title: post.title,
    description: post.description,
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw })) as Locale;
  const post = getBlogPost(locale, slug);
  if (!post) notFound();
  const path = `/${locale}/blog/${slug}`;
  const data: Record<string, unknown>[] = [
    articleJsonLd({ title: post.title, description: post.description, path, date: post.date, locale }),
    breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: locale === "fr" ? "Blogue" : "Blog", path: `/${locale}/blog` }, { name: post.title, path }]),
  ];
  if (post.faqs.length) data.push(faqJsonLd(post.faqs));
  return <main id="main-content"><JsonLd data={data} /><BlogArticlePage locale={locale} post={post} /></main>;
}
