import type { Metadata } from "next";
import { ServicesIndexPage } from "@/components/sections/HomePage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata, JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
    return pageMetadata({ locale, path: "/services", title: locale === "fr" ? "Services de rénovation au N.-B. et en N.-É." : "Renovation Services in NB & NS", description: locale === "fr" ? "Gypse, peinture, planchers, moulures, installation d’armoires de cuisine, rénovation complète de sous-sol et sous-traitance commerciale à Moncton et Halifax." : "Drywall, painting, flooring, trim, kitchen cabinet installation, complete basement renovation and commercial subcontracting in Moncton and Halifax." });
}
export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><JsonLd data={breadcrumbJsonLd([{ name: locale === "fr" ? "Accueil" : "Home", path: `/${locale}` }, { name: "Services", path: `/${locale}/services` }])} /><ServicesIndexPage locale={locale} /></main>;
}