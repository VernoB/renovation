import type { Metadata } from "next";
import { HomePage } from "@/components/sections/HomePage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({
    locale,
    title: locale === "fr" ? "Rénovation résidentielle à Moncton, Dieppe, Riverview et Halifax" : "Residential Renovation in Moncton, Dieppe, Riverview & Halifax",
    description: locale === "fr" ? "Rénovation résidentielle, sous-sols complets, armoires de cuisine, salles de bain et gypse à Moncton, Dieppe, Riverview, au Nouveau-Brunswick et à Halifax, en Nouvelle-Écosse. Demandez une soumission gratuite." : "Residential renovation, complete basements, kitchen cabinets, bathroom remodeling and drywall & taping in Moncton, Dieppe, Riverview, New Brunswick and Halifax, Nova Scotia. Request a free estimate.",
  });
}

export default async function LocaleHome({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><HomePage locale={locale} /></main>;
}