import type { MetadataRoute } from "next";
import { services } from "@/config/services";
import { cities } from "@/config/locations";
import { guides } from "@/config/guides";
import { siteConfig } from "@/config/site";
import { getBlogPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const staticPaths = ["", "/services", "/portfolio", "/locations", "/contractors", "/guides", "/blog", "/booking", "/privacy"];
  const entries: MetadataRoute.Sitemap = [];

  const push = (enPath: string, frPath: string, priority: number, changeFrequency: "weekly" | "monthly") => {
    for (const locale of ["en", "fr"] as const) {
      const path = locale === "fr" ? frPath : enPath;
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date("2026-12-20"),
        changeFrequency,
        priority,
        alternates: { languages: { "en-CA": `${base}/en${enPath}`, "fr-CA": `${base}/fr${frPath}`, "x-default": `${base}/en${enPath}` } },
      });
    }
  };

  for (const path of staticPaths) push(path, path, path === "" ? 1 : 0.8, path === "" || path === "/blog" ? "weekly" : "monthly");
  for (const service of services) push(`/services/${service.slugs.en}`, `/services/${service.slugs.fr}`, 0.8, "monthly");
  for (const city of cities) {
    push(`/locations/${city.slug}`, `/locations/${city.slug}`, 0.75, "monthly");
    for (const service of services) push(`/locations/${city.slug}/${service.slugs.en}`, `/locations/${city.slug}/${service.slugs.fr}`, 0.65, "monthly");
  }
  for (const guide of guides) push(`/guides/${guide.slug}`, `/guides/${guide.slug}`, 0.6, "monthly");

  const enPosts = getBlogPosts("en");
  const frPosts = getBlogPosts("fr");
  const pairedFr = new Set<string>();
  for (const post of enPosts) {
    const fr = frPosts.find((item) => item.slug === post.slug) ?? frPosts.find((item) => item.date === post.date);
    if (fr) pairedFr.add(fr.slug);
    push(`/blog/${post.slug}`, `/blog/${fr?.slug ?? post.slug}`, 0.7, "weekly");
  }
  for (const post of frPosts) {
    if (!pairedFr.has(post.slug)) push(`/blog/${post.slug}`, `/blog/${post.slug}`, 0.7, "weekly");
  }
  return entries;
}
