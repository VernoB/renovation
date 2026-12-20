import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { metadataBase: siteConfig.url, title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-ink px-6 text-white"><div className="max-w-lg text-center"><p className="eyebrow text-copper-light">404</p><h1 className="display mt-5 text-5xl">This page is not available.</h1><p className="mt-5 leading-8 text-white/75">The link may have changed, or the page may not exist in this language.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/en" className="rounded-full bg-copper px-6 py-3 text-sm font-bold">English home</Link><Link href="/fr" className="rounded-full border border-white/25 px-6 py-3 text-sm font-bold">Accueil français</Link></div></div></main>;
}