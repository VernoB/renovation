import type { Metadata } from "next";
import { ContractorsPage } from "@/components/sections/ContractorsPage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({ locale, path: "/contractors", title: locale === "fr" ? "Sous-traitance pour entrepreneurs généraux" : "Subcontracting for General Contractors", description: locale === "fr" ? "Capacité de finition intérieure pour entrepreneurs généraux : gypse, peinture, planchers et moulures au N.-B. et en N.-É." : "Interior finishing capacity for general contractors: drywall, paint, flooring and trim across NB and NS." });
}
export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><ContractorsPage locale={locale} /></main>;
}