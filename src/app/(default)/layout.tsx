import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { siteConfig } from "@/config/site";
import { metadataBase } from "@/lib/seo";
import { requireNonceRendering } from "@/lib/nonce";
import "../globals.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#17211f", colorScheme: "light" };
export const metadata: Metadata = {
  metadataBase,
  title: `${siteConfig.legalName} | Renovation in NB & NS`,
  description: siteConfig.description,
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }], apple: "/apple-icon" },
  robots: { index: false, follow: true },
  alternates: { canonical: "/en" },
};

export default async function DefaultRootLayout({ children }: { children: React.ReactNode }) {
  await requireNonceRendering();
  return <html lang="en-CA" className={fontVariables}><body>{children}</body></html>;
}