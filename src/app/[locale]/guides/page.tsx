import type { Metadata } from "next";
import { GuidesIndexPage } from "@/components/sections/HomePage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({ locale, path: "/guides", title: locale === "fr" ? "Guides de rénovation au N.-B. et en N.-É." : "Renovation Guides for NB & NS", description: locale === "fr" ? "Conseils pratiques sur la réparation de gypse, les budgets de rénovation et la remise à neuf de logements." : "Practical guidance on drywall repair, renovation budgeting and rental turnovers." });
}
export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><GuidesIndexPage locale={locale} /></main>;
}