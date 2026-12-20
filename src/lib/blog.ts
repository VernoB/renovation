import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { BlogPost, Locale } from "@/types/content";
import { parseFrontmatter } from "./markdown";

function blogDir(locale: Locale) {
  return join(process.cwd(), "content/blog", locale);
}

function asString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function asStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function getBlogPosts(locale: Locale): BlogPost[] {
  let files: string[] = [];
  try { files = readdirSync(blogDir(locale)).filter((file) => file.endsWith(".md")); } catch { return []; }
  return files.map((file) => {
    const raw = readFileSync(join(blogDir(locale), file), "utf8");
    const { data, content } = parseFrontmatter(raw);
    const faqs = Array.isArray(data.faqs)
      ? data.faqs.flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const faq = item as { question?: unknown; answer?: unknown };
        return typeof faq.question === "string" && typeof faq.answer === "string" ? [{ question: faq.question, answer: faq.answer }] : [];
      })
      : [];
    return {
      title: asString(data.title),
      description: asString(data.description),
      slug: asString(data.slug) || file.replace(/\.md$/, ""),
      date: asString(data.date),
      category: asString(data.category),
      keywords: asStringArray(data.keywords),
      readingTime: asString(data.readingTime),
      faqs,
      content,
      locale,
    } satisfies BlogPost;
  }).filter((post) => post.title && post.slug).sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(locale: Locale, slug: string) {
  return getBlogPosts(locale).find((post) => post.slug === slug);
}

export function blogStaticParams(locale: Locale) {
  return getBlogPosts(locale).map((post) => ({ slug: post.slug }));
}
