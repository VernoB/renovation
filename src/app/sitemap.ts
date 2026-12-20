import type { MetadataRoute } from "next";
import { services } from "@/config/services";
import { cities } from "@/config/locations";
import { guides } from "@/config/guides";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const paths = ["", "/services", "/locations", "/contractors", "/guides", "/booking", "/privacy"];
  for (const service of services) paths.push(`/services/${service.slug}`);
  for (const city of cities) {
    paths.push(`/locations/${city.slug}`);
    for (const service of services) paths.push(`/locations/${city.slug}/${service.slug}`);
  }
  for (const guide of guides) paths.push(`/guides/${guide.slug}`);
  return ["en", "fr"].flatMap((locale) => paths.map((path) => ({
    url: `${base}/${locale}${path}`,
    lastModified: new Date("2026-12-17"),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.split("/").length <= 2 ? 0.8 : 0.65,
    alternates: { languages: { en: `${base}/en${path}`, fr: `${base}/fr${path}` } },
  })));
}