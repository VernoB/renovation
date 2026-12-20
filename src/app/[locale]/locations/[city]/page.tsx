import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cities, getCity } from "@/config/locations";
import { services } from "@/config/services";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata, JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import { CityDetailPage } from "@/components/sections/CityDetailPage";
import { siteConfig } from "@/config/site";

export function generateStaticParams() { return cities.map((city) => ({ city: city.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string; city: string }> }): Promise<Metadata> {
  const { locale: raw, city: slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const city = getCity(slug);
  if (!city) return { metadataBase: siteConfig.url };
  return pageMetadata({ locale, path: `/locations/${slug}`, title: locale === "fr" ? `Rénovation à ${city.name}, ${city.province}` : `Renovation in ${city.name}, ${city.province}`, description: city.regionNote[locale] });
}
export default async function Page({ params }: { params: Promise<{ locale: string; city: string }> }) {
  const { locale: raw, city: slug } = await params;
  const locale = await resolveLocale(Promise.resolve({ locale: raw }));
  const city = getCity(slug);
  if (!city) notFound();
  return <main id="main-content">
    <JsonLd data={breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: locale === "fr" ? "Secteurs" : "Service areas", path: `/${locale}/locations` }, { name: city.name, path: `/${locale}/locations/${city.slug}` }])} />
    <CityDetailPage locale={locale} city={city} services={services} />
  </main>;
}