import type { Metadata } from "next";
import { HomePage } from "@/components/sections/HomePage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    title: locale === "fr" ? "Rénovation résidentielle et commerciale au N.-B. et en N.-É." : "Residential & Commercial Renovation in NB & NS",
    description: locale === "fr" ? "Gypse, peinture, planchers, moulures, installation d’armoires de cuisine et rénovation complète de sous-sol à Moncton, Dieppe, Halifax et dans les communautés desservies du N.-B. et de la N.-É. Demandez une soumission." : "Drywall, painting, flooring, trim, kitchen cabinet installation and complete basement renovation in Moncton, Dieppe, Halifax and service communities across NB and NS. Request an estimate.",
  });
}

export default async function LocaleHome({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><HomePage locale={locale} /></main>;
}