import type { Metadata } from "next";
import { LocationsIndexPage } from "@/components/sections/HomePage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({ locale, path: "/locations", title: locale === "fr" ? "Secteurs desservis au N.-B. et en N.-É." : "Service Areas in NB & NS", description: locale === "fr" ? "Services de rénovation à Moncton, Dieppe, Riverview, Shediac, Saint John, Fredericton, Halifax, Dartmouth et Bedford." : "Renovation services in Moncton, Dieppe, Riverview, Shediac, Saint John, Fredericton, Halifax, Dartmouth and Bedford." });
}
export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><LocationsIndexPage locale={locale} /></main>;
}