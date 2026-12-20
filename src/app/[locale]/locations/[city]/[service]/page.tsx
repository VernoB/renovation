import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { cities, getCity } from "@/config/locations";
import { getService, isCanonicalServiceSlug, serviceSlug, services } from "@/config/services";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata, JsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { LocalServicePage } from "@/components/sections/LocalServicePage";
import { localServiceDescription, localServiceFaqs, localServiceTitle } from "@/config/local-content";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  const slugs = [...new Set(services.flatMap((service) => [service.slugs.en, service.slugs.fr]))];
  return cities.flatMap((city) => slugs.map((service) => ({ city: city.slug, service })));
}
export async function generateMetadata({ params }: { params: Promise<{ locale: string; city: string; service: string }> }): Promise<Metadata> {
  const { locale: raw, city: citySlug, service: serviceParam } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const city = getCity(citySlug); const service = getService(serviceParam);
  if (!city || !service) return { metadataBase: siteConfig.url };
  return pageMetadata({
    locale,
    localizedPaths: { en: `/locations/${citySlug}/${service.slugs.en}`, fr: `/locations/${citySlug}/${service.slugs.fr}` },
    title: localServiceTitle(city, service, locale),
    description: localServiceDescription(city, service, locale),
  });
}
export default async function Page({ params }: { params: Promise<{ locale: string; city: string; service: string }> }) {
  const { locale: raw, city: citySlug, service: serviceParam } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const city = getCity(citySlug); const service = getService(serviceParam);
  if (!city || !service) notFound();
  if (!isCanonicalServiceSlug(service, locale, serviceParam)) redirect(`/${locale}/locations/${city.slug}/${serviceSlug(service, locale)}`);
  const path = `/${locale}/locations/${city.slug}/${serviceSlug(service, locale)}`;
  const faq = localServiceFaqs(city, service, locale);
  return <main id="main-content">
    <JsonLd data={[serviceJsonLd({ locale, serviceName: service.title[locale], description: `${service.description[locale]} ${city.context[locale]} ${city.housingNote[locale]}`, city: city.name, path }), faqJsonLd(faq), breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: locale === "fr" ? "Secteurs" : "Service areas", path: `/${locale}/locations` }, { name: city.name, path: `/${locale}/locations/${city.slug}` }, { name: service.title[locale], path }])]} />
    <LocalServicePage locale={locale} city={city} service={service} />
  </main>;
}
