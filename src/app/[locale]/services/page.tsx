import type { Metadata } from "next";
import { ServicesIndexPage } from "@/components/sections/HomePage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata, JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
    return pageMetadata({ locale, path: "/services", title: locale === "fr" ? "Services de rénovation à Moncton et Halifax" : "Renovation Services in Moncton & Halifax", description: locale === "fr" ? "Rénovation complète de sous-sol, pose d’armoires de cuisine, salles de bain, gypse, peinture et finition à Moncton, Dieppe, Riverview et Halifax." : "Complete basement renovation, kitchen cabinet installation, bathrooms, drywall, painting and finishing in Moncton, Dieppe, Riverview and Halifax." });
}
export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><JsonLd data={breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: "Services", path: `/${locale}/services` }])} /><ServicesIndexPage locale={locale} /></main>;
}