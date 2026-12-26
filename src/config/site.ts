import type { Locale } from "@/types/content";

export const siteConfig = {
  legalName: "Phaneroo Renovation Inc.",
  tradeName: "Phaneroo Renovation",
  alternateName: "Phaneroo",
  description:
    "Residential renovation, complete basements, kitchen cabinets, bathroom remodeling and drywall in Moncton, Dieppe, Riverview, New Brunswick and Halifax, Nova Scotia.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.phanerooventures.com",
  contact: {
    name: "Brown Verno",
    phoneDisplay: "(506) 871-6122",
    phoneHref: "+15068716122",
    email: "contact@phanerooventures.com",
    address: {
      streetAddress: "59 Redmond Street",
      addressLocality: "Moncton",
      addressRegion: "NB",
      addressCountry: "CA",
      display: "59 Redmond Street, Moncton, NB",
    },
  },
  locales: ["en", "fr"] as const satisfies readonly Locale[],
  defaultLocale: "en" as Locale,
  certifications: ["WHMIS", "Fall Protection", "Aerial Lift"],
  // Compliance flags: only enable after verifiable, current evidence is available.
  showInsuranceBadge: false,
  showWcbBadge: false,
  googlePlaceId: process.env.GOOGLE_PLACE_ID ?? "",
  googleReviewUrl: process.env.GOOGLE_REVIEW_URL ?? "",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
  serviceAreas: [
    { name: "Moncton", region: "NB" },
    { name: "Dieppe", region: "NB" },
    { name: "Riverview", region: "NB" },
    { name: "Shediac", region: "NB" },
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
