import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer, MobileActionBar } from "@/components/layout/Footer";
import { isLocale } from "@/messages";
import { localeStaticParams } from "@/lib/locale";
import { fontVariables } from "@/lib/fonts";
import { siteConfig } from "@/config/site";
import { metadataBase } from "@/lib/seo";
import type { Locale } from "@/types/content";
import { requireNonceRendering } from "@/lib/nonce";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import "../globals.css";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#17211f", colorScheme: "light" };
const baseMetadataConfig: Metadata = {
  metadataBase,
  description: siteConfig.description,
  applicationName: siteConfig.legalName,
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  formatDetection: { telephone: true, email: true, address: false },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }], apple: "/apple-icon" },
};

export function generateStaticParams() { return localeStaticParams(); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    ...baseMetadataConfig,
    metadataBase,
    title: {
      default: locale === "fr" ? `${siteConfig.legalName} | Rénovation à Moncton et Halifax` : `${siteConfig.legalName} | Renovation in Moncton & Halifax`,
      template: `%s | ${siteConfig.tradeName}`,
    },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  await requireNonceRendering();
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const htmlLang = locale === "fr" ? "fr-CA" : "en-CA";
  return <html lang={htmlLang} className={fontVariables} suppressHydrationWarning>
    <body>
      <a href="#main-content" className="skip-link">{locale === "fr" ? "Aller au contenu" : "Skip to content"}</a>
      <Header locale={locale as Locale} />
      <div className="pt-[5.2rem]">{children}</div>
      <Footer locale={locale as Locale} />
      <MobileActionBar locale={locale as Locale} />
      <GoogleAnalytics />
    </body>
  </html>;
}