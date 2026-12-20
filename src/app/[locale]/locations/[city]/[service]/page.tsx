import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cities, getCity } from "@/config/locations";
import { getService, services } from "@/config/services";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata, JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { LocalServicePage } from "@/components/sections/LocalServicePage";

export function generateStaticParams() { return cities.flatMap((city) => services.map((service) => ({ city: city.slug, service: service.slug }))); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string; city: string; service: string }> }): Promise<Metadata> {
  const { locale: raw, city: citySlug, service: serviceSlug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const city = getCity(citySlug); const service = getService(serviceSlug);
  if (!city || !service) return {};
  return pageMetadata({ locale, path: `/locations/${citySlug}/${serviceSlug}`, title: `${service.title[locale]} — ${city.name}, ${city.province}`, description: `${service.short[locale]} ${city.regionNote[locale]}` });
}
export default async function Page({ params }: { params: Promise<{ locale: string; city: string; service: string }> }) {
  const { locale: raw, city: citySlug, service: serviceSlug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const city = getCity(citySlug); const service = getService(serviceSlug);
  if (!city || !service) notFound();
  const path = `/${locale}/locations/${city.slug}/${service.slug}`;
  const faq = service.faq.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  return <main id="main-content">
    <JsonLd data={[serviceJsonLd({ locale, serviceName: service.title[locale], description: `${service.description[locale]} ${city.context[locale]}`, city: city.name, path }), faqJsonLd(faq), breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: locale === "fr" ? "Secteurs" : "Service areas", path: `/${locale}/locations` }, { name: city.name, path: `/${locale}/locations/${city.slug}` }, { name: service.title[locale], path }])]} />
    <LocalServicePage locale={locale} city={city} service={service} />
  </main>;
}