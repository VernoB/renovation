import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { preferredLocale } from "@/lib/preferred-locale";
import { metadataBase } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase,
  title: `${siteConfig.legalName} | Renovation in NB & NS`,
  description: siteConfig.description,
  robots: { index: false, follow: true },
  alternates: { canonical: "/en" },
};

export default async function RootRedirectPage() {
  const locale = preferredLocale((await headers()).get("accept-language"));
  redirect(`/${locale}`);
}
