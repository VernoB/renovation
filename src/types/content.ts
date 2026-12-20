export type Locale = "en" | "fr";
export type Province = "NB" | "NS";
export type ServiceSlug =
  | "drywall"
  | "painting"
  | "flooring"
  | "trim-carpentry"
  | "renovation-turnovers"
  | "gc-commercial";

export type LocalizedText = Record<Locale, string>;

export type City = {
  slug: string;
  name: string;
  province: Province;
  provinceName: LocalizedText;
  regionNote: LocalizedText;
  context: LocalizedText;
};

export type Service = {
  slug: ServiceSlug;
  title: LocalizedText;
  short: LocalizedText;
  description: LocalizedText;
  includes: Record<Locale, string[]>;
  keywords: Record<Locale, string[]>;
  faq: { question: LocalizedText; answer: LocalizedText }[];
};

export type Project = {
  id: string;
  title: LocalizedText;
  location: string;
  service: ServiceSlug;
  beforeImage: string | null;
  afterImage: string | null;
  beforeAlt: LocalizedText;
  afterAlt: LocalizedText;
  status: "placeholder" | "published";
};

export type Guide = {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  publishedAt: string;
  readingMinutes: number;
  sections: { heading: LocalizedText; paragraphs: LocalizedText[] }[];
};