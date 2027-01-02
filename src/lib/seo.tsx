import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { services } from "@/config/services";
import type { Locale } from "@/types/content";
import { getNonce } from "./nonce";

export const metadataBase = new URL(siteConfig.url);

export function absoluteUrl(path = "") {
  return new URL(path.replace(/^\//, ""), `${siteConfig.url.replace(/\/$/, "")}/`).toString();
}

export function localeAlternates(locale: Locale, path = "", localizedPaths?: { en: string; fr: string }) {
  const clean = path && path !== "/" ? `/${path.replace(/^\/+/, "")}` : "";
  const enPath = localizedPaths?.en ?? clean;
  const frPath = localizedPaths?.fr ?? clean;
  return {
    canonical: absoluteUrl(`/${locale}${locale === "fr" ? frPath : enPath}`),
    languages: {
      "en-CA": absoluteUrl(`/en${enPath}`),
      "fr-CA": absoluteUrl(`/fr${frPath}`),
      "x-default": absoluteUrl(`/en${enPath}`),
    },
  };
}

export function pageMetadata({ locale, title, description, path = "", localizedPaths }: { locale: Locale; title: string; description: string; path?: string; localizedPaths?: { en: string; fr: string } }): Metadata {
  const canonicalPath = localizedPaths ? (locale === "fr" ? localizedPaths.fr : localizedPaths.en) : path;
  const url = absoluteUrl(`/${locale}${canonicalPath ? `/${canonicalPath.replace(/^\/+/, "")}` : ""}`);
  return {
    metadataBase,
    title, description, alternates: localeAlternates(locale, path, localizedPaths),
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
    "@id": `${siteConfig.url.replace(/\/$/, "")}/#business`,
    name: siteConfig.legalName,
    alternateName: [siteConfig.tradeName, siteConfig.alternateName],
    url: absoluteUrl(`/${locale}`),
    telephone: siteConfig.contact.phoneHref,
    email: siteConfig.contact.email,
    logo: absoluteUrl("/phaneroo-mark.svg"),
    image: absoluteUrl("/images/before-after/basement-bathroom-renovation-after-moncton-nb.webp"),
    description: locale === "fr"
      ? "Rénovation résidentielle, sous-sols complets, armoires de cuisine, salles de bain et gypse à Moncton, Dieppe, Riverview, au Nouveau-Brunswick et à Halifax, en Nouvelle-Écosse."
      : siteConfig.description,
    availableLanguage: ["English", "French"],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address.streetAddress,
      addressLocality: siteConfig.contact.address.addressLocality,
      addressRegion: siteConfig.contact.address.addressRegion,
      addressCountry: siteConfig.contact.address.addressCountry,
    },
    areaServed: siteConfig.serviceAreas.map((area) => ({ "@type": "City", name: area.name, containedInPlace: { "@type": "AdministrativeArea", name: area.region === "NB" ? "New Brunswick" : "Nova Scotia" } })),
    contactPoint: { "@type": "ContactPoint", name: siteConfig.contact.name, telephone: siteConfig.contact.phoneHref, email: siteConfig.contact.email, contactType: "customer service", availableLanguage: ["en", "fr"] },
    knowsAbout: ["Residential renovation", "Complete basement renovation", "Kitchen cabinet installation", "Bathroom renovation", "Drywall and taping", "Interior painting"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "fr" ? "Services de rénovation" : "Renovation services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title[locale], description: service.short[locale] },
      })),
    },
  };
}

export function serviceJsonLd({ serviceName, description, city, path }: { locale: Locale; serviceName: string; description: string; city?: string; path: string }) {
  return {
    "@context": "https://schema.org", "@type": "Service",
    name: city ? `${serviceName} — ${city}` : serviceName,
    description, url: absoluteUrl(path),
    provider: { "@id": `${siteConfig.url.replace(/\/$/, "")}/#business` },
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

export function articleJsonLd({ title, description, path, date, locale }: { title: string; description: string; path: string; date: string; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    inLanguage: locale === "fr" ? "fr-CA" : "en-CA",
    author: { "@type": "Organization", name: siteConfig.legalName },
    publisher: { "@type": "Organization", name: siteConfig.legalName, url: siteConfig.url, logo: absoluteUrl("/phaneroo-mark.svg") },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
    image: absoluteUrl("/images/before-after/basement-bathroom-renovation-after-moncton-nb.webp"),
  };
}

export async function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const nonce = await getNonce();
  return <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
