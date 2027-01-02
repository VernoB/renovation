import type { Metadata } from "next";
import { PortfolioPage } from "@/components/sections/PortfolioPage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata, JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    path: "/portfolio",
    title: locale === "fr" ? "Réalisations à Moncton" : "Renovation Portfolio in Moncton",
    description: locale === "fr"
      ? "Photos réelles d’un chantier à Moncton, au N.-B. : salle de bain de sous-sol, armoires de cuisine, porte intérieure et comptoir avec évier en inox."
      : "Real project photos from a job in Moncton, NB: basement bathroom, kitchen cabinets, interior door installation and a countertop with a stainless sink.",
  });
}
export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><JsonLd data={breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: locale === "fr" ? "Réalisations" : "Portfolio", path: `/${locale}/portfolio` }])} /><PortfolioPage locale={locale} /></main>;
}
