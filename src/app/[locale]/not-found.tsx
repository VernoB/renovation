import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { metadataBase: siteConfig.url, title: "Page not found", robots: { index: false, follow: false } };

export default function LocaleNotFound() {
  return <main className="grid min-h-[75vh] place-items-center bg-ink px-6 py-20 text-white"><div className="max-w-lg text-center"><p className="eyebrow text-copper-light">404</p><h1 className="display mt-5 text-5xl">Page not found.</h1><p className="mt-5 leading-8 text-white/75">This page may not exist in this language. / Cette page n’existe peut-être pas dans cette langue.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/en" className="rounded-full bg-copper px-6 py-3 text-sm font-bold">English home</Link><Link href="/fr" className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold">Accueil français</Link></div></div></main>;
}