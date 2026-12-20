import type { Locale } from "@/types/content";

export const siteConfig = {
  legalName: "Phaneroo Group Inc.",
  tradeName: "Phaneroo",
  description:
    "Residential and commercial renovation services in New Brunswick and Nova Scotia.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://phaneroogroup.com",
  contact: {
    name: "Brown Verno",
    phoneDisplay: "(506) 871-6122",
    phoneHref: "+15068716122",
    email: "support@phanerooventures.com",
  },
  locales: ["en", "fr"] as const satisfies readonly Locale[],
  defaultLocale: "en" as Locale,
  certifications: ["WHMIS", "Fall Protection", "Aerial Lift"],
  // Compliance flags: only enable after verifiable, current evidence is available.
  showInsuranceBadge: false,
  showWcbBadge: false,
  googlePlaceId: process.env.GOOGLE_PLACE_ID ?? "",
  googleReviewUrl: process.env.GOOGLE_REVIEW_URL ?? "",
  serviceAreas: [
    { name: "Moncton", region: "NB" },
    { name: "Dieppe", region: "NB" },
    { name: "Riverview", region: "NB" },
    { name: "Saint John", region: "NB" },
    { name: "Fredericton", region: "NB" },
    { name: "Halifax", region: "NS" },
    { name: "Dartmouth", region: "NS" },
    { name: "Bedford", region: "NS" },
  ],
  social: {
    facebook: "",
    instagram: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
export const isProduction = process.env.NODE_ENV === "production";