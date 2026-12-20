import { notFound } from "next/navigation";
import type { Locale } from "@/types/content";
import { isLocale } from "@/messages";

export type LocaleParams = Promise<{ locale: string }>;

export async function resolveLocale(params: LocaleParams): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}

export function localeStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }];
}