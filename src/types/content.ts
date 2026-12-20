export type Locale = "en" | "fr";
export type Province = "NB" | "NS";
export type ServiceSlug =
  | "basement-renovation"
  | "kitchen-cabinet-installation"
  | "bathroom-renovation"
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
  housingNote: LocalizedText;
  planningNote: LocalizedText;
};

export type Service = {
  slug: ServiceSlug;
  slugs: LocalizedText;
  title: LocalizedText;
  short: LocalizedText;
  description: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  includes: Record<Locale, string[]>;
  keywords: Record<Locale, string[]>;
  faq: { question: LocalizedText; answer: LocalizedText }[];
  related: ServiceSlug[];
  photoIds: string[];
  projectIds: string[];
};

export type Project = {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  service: ServiceSlug;
  serviceLabel: LocalizedText;
  summary: LocalizedText;
  beforeImage: string | null;
  afterImage: string | null;
  beforeAlt: LocalizedText;
  afterAlt: LocalizedText;
  width: number;
  height: number;
  status: "placeholder" | "published";
};

export type ProjectPhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  title: LocalizedText;
  caption: LocalizedText;
  alt: LocalizedText;
};

export type Guide = {
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  publishedAt: string;
  readingMinutes: number;
  sections: { heading: LocalizedText; paragraphs: LocalizedText[] }[];
};

export type BlogFaq = { question: string; answer: string };

export type BlogPost = {
  title: string;
  description: string;
  slug: string;
  date: string;
  category: string;
  keywords: string[];
  readingTime: string;
  faqs: BlogFaq[];
  content: string;
  locale: Locale;
};
