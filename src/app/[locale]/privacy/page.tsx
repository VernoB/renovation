import type { Metadata } from "next";
import { PrivacyPage } from "@/components/sections/PrivacyPage";
import { resolveLocale, localeStaticParams, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return localeStaticParams(); }
export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata({ locale, path: "/privacy", title: locale === "fr" ? "Politique de confidentialité" : "Privacy Policy", description: locale === "fr" ? "Comment Phaneroo Renovation Inc. traite vos coordonnées et photos de chantier conformément à la LPRPDE." : "How Phaneroo Renovation Inc. handles your contact details and project photos under PIPEDA." });
}
export default async function Page({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params);
  return <main id="main-content"><PrivacyPage locale={locale} /></main>;
}