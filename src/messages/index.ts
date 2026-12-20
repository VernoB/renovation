import type { Locale } from "@/types/content";
import { en } from "./en";
import { fr } from "./fr";

export const messages = { en, fr };
export type Messages = typeof en;

export function getMessages(locale: string): Messages {
  return locale === "fr" ? (fr as unknown as Messages) : en;
}

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "fr";
}

export function localizedPath(locale: Locale, path = "") {
  const normalized = path && path !== "/" ? `/${path.replace(/^\/+/, "")}` : "";
  return `/${locale}${normalized}`;
}

export function formatPhone(locale: Locale) {
  return locale === "fr" ? "(506) 871-6122" : "(506) 871-6122";
}