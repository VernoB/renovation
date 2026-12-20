import type { Locale } from "@/types/content";
import { privacyEn } from "./privacy-en";
import { privacyFr } from "./privacy-fr";

export type PrivacySection = { title: string; body: string[] };
export const privacyContent: Record<Locale, { intro: string; sections: PrivacySection[] }> = {
  en: privacyEn,
  fr: privacyFr,
};