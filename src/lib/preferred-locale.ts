import { siteConfig } from "@/config/site";
import type { Locale } from "@/types/content";

/** Pick `en` or `fr` from an Accept-Language header, defaulting to English. */
export function preferredLocale(acceptLanguage: string | null | undefined): Locale {
  if (!acceptLanguage?.trim()) return siteConfig.defaultLocale;

  const ranked = acceptLanguage
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = rawTag.trim().toLowerCase();
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const quality = qParam ? Number(qParam.trim().slice(2)) : 1;
      return { tag, quality: Number.isFinite(quality) ? quality : 0 };
    })
    .filter((entry) => entry.tag && entry.tag !== "*" && entry.quality > 0)
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of ranked) {
    if (tag === "fr" || tag.startsWith("fr-")) return "fr";
    if (tag === "en" || tag.startsWith("en-")) return "en";
  }

  return siteConfig.defaultLocale;
}
