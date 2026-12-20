import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getService, isCanonicalServiceSlug, serviceSlug, serviceStaticParams } from "@/config/services";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata, JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { siteConfig } from "@/config/site";

export function generateStaticParams() { return serviceStaticParams(); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const service = getService(slug);
  if (!service) return { metadataBase: siteConfig.url };
  return pageMetadata({
    locale,
    localizedPaths: { en: `/services/${service.slugs.en}`, fr: `/services/${service.slugs.fr}` },
    title: service.seoTitle[locale],
    description: service.seoDescription[locale],
  });
}
export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const service = getService(slug);
  if (!service) notFound();
  if (!isCanonicalServiceSlug(service, locale, slug)) redirect(`/${locale}/services/${serviceSlug(service, locale)}`);
  const path = `/${locale}/services/${serviceSlug(service, locale)}`;
  const faq = service.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  return <main id="main-content">
    <JsonLd data={[serviceJsonLd({ locale, serviceName: service.title[locale], description: service.description[locale], path }), faqJsonLd(faq), breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: "Services", path: `/${locale}/services` }, { name: service.title[locale], path }])]} />
    <ServiceDetailPage locale={locale} service={service} />
  </main>;
}
