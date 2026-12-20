import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getService, services } from "@/config/services";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata, JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ locale, path: `/services/${slug}`, title: `${service.title[locale]} | NB & NS`, description: service.short[locale] });
}
export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const service = getService(slug);
  if (!service) notFound();
  const faq = service.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  return <main id="main-content">
    <JsonLd data={[serviceJsonLd({ locale, serviceName: service.title[locale], description: service.description[locale], path: `/${locale}/services/${slug}` }), faqJsonLd(faq), breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: "Services", path: `/${locale}/services` }, { name: service.title[locale], path: `/${locale}/services/${slug}` }])]} />
    <ServiceDetailPage locale={locale} service={service} />
  </main>;
}