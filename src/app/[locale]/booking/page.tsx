import type { Metadata } from "next";
import { BookingPage } from "@/components/sections/BookingPage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata, JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({ locale, path: "/booking", title: locale === "fr" ? "Demande de soumission ou de visite" : "Request an Estimate or Visit", description: locale === "fr" ? "Décrivez votre projet, ajoutez jusqu’à cinq photos et demandez un appel ou une visite au Nouveau-Brunswick ou en Nouvelle-Écosse." : "Describe your project, add up to five photos and request a call or visit in New Brunswick or Nova Scotia." });
}
export default async function Page({ params, searchParams }: { params: LocaleParams; searchParams: Promise<{ service?: string }> }) {
  const locale = await resolveLocale(params);
  const { service = "" } = await searchParams;
  return <main id="main-content"><JsonLd data={breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: locale === "fr" ? "Soumission" : "Estimate", path: `/${locale}/booking` }])} /><BookingPage locale={locale} initialService={service.slice(0, 60)} /></main>;
}