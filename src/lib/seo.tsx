import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/types/content";
import { getNonce } from "./nonce";

export function absoluteUrl(path = "") {
  return new URL(path.replace(/^\//, ""), `${siteConfig.url.replace(/\/$/, "")}/`).toString();
}

export function localeAlternates(locale: Locale, path = "") {
  const clean = path && path !== "/" ? `/${path.replace(/^\/+/, "")}` : "";
  return {
    canonical: absoluteUrl(`/${locale}${clean}`),
    languages: {
      en: absoluteUrl(`/en${clean}`),
      fr: absoluteUrl(`/fr${clean}`),
      "x-default": absoluteUrl(`/en${clean}`),
    },
  };
}

export function pageMetadata({ locale, title, description, path = "" }: { locale: Locale; title: string; description: string; path?: string }): Metadata {
  const url = absoluteUrl(`/${locale}${path ? `/${path.replace(/^\/+/, "")}` : ""}`);
  return {
    title, description, alternates: localeAlternates(locale, path),
    openGraph: {
      type: "website", locale: locale === "fr" ? "fr_CA" : "en_CA", url,
      siteName: siteConfig.legalName, title, description,
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: siteConfig.legalName }],
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  };
}

export function localBusinessJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.legalName,
    alternateName: siteConfig.tradeName,
    url: absoluteUrl(`/${locale}`),
    telephone: siteConfig.contact.phoneHref,
    email: siteConfig.contact.email,
    description: locale === "fr" ? "Services de rénovation résidentielle et commerciale au Nouveau-Brunswick et en Nouvelle-Écosse." : siteConfig.description,
    availableLanguage: ["English", "French"],
    areaServed: siteConfig.serviceAreas.map((area) => ({ "@type": "City", name: area.name, containedInPlace: { "@type": "AdministrativeArea", name: area.region === "NB" ? "New Brunswick" : "Nova Scotia" } })),
    contactPoint: { "@type": "ContactPoint", name: siteConfig.contact.name, telephone: siteConfig.contact.phoneHref, email: siteConfig.contact.email, contactType: "customer service", availableLanguage: ["en", "fr"] },
    knowsAbout: ["Drywall", "Interior painting", "Flooring", "Interior trim", "Kitchen cabinet installation", "Complete basement renovation", "Residential renovation", "Commercial finishing"],
    // Deliberately no aggregateRating, reviews, geo, address or badges without verified data.
  };
}

export function serviceJsonLd({ serviceName, description, city, path }: { locale: Locale; serviceName: string; description: string; city?: string; path: string }) {
  return {
    "@context": "https://schema.org", "@type": "Service",
    name: city ? `${serviceName} — ${city}` : serviceName,
    description, url: absoluteUrl(path),
    provider: { "@id": `${siteConfig.url}/#business` },
    areaServed: city ?? ["New Brunswick", "Nova Scotia"],
    availableLanguage: ["en", "fr"],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.path) })) };
}

export function faqJsonLd(faq: { question: string; answer: string }[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };
}

export async function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const nonce = await getNonce();
  return <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}