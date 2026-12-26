import type { Locale } from "@/types/content";
import { getMessages } from "@/messages";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/ui";
import { BookingForm } from "@/components/booking/BookingForm";

export function BookingPage({ locale, initialService = "" }: { locale: Locale; initialService?: string }) {
  const fr = locale === "fr";
  const m = getMessages(locale);
  return <>
    <PageHero eyebrow={fr ? "Soumission et réservation" : "Estimate & booking"} title={m.booking.title} body={m.booking.subtitle} />
    <section className="bg-paper py-14 sm:py-20"><div className="container-x grid gap-10 lg:grid-cols-[1fr_20rem] lg:items-start">
      <div className="min-w-0"><BookingForm locale={locale} initialService={initialService} /></div>
      <aside className="rounded-2xl bg-ink p-7 text-white lg:sticky lg:top-28"><p className="eyebrow text-copper-light">{fr ? "Besoin d’aide?" : "Need help?"}</p><h2 className="mt-4 text-2xl font-extrabold">{fr ? "Parlons de votre projet." : "Let’s talk about your project."}</h2><p className="mt-4 text-sm leading-7 text-white/75">{fr ? "Vous préférez le téléphone ou le courriel? Nous sommes là pour clarifier la prochaine étape." : "Prefer phone or email? We can help clarify the next step."}</p><a href={`tel:${siteConfig.contact.phoneHref}`} className="mt-7 block text-xl font-extrabold hover:text-copper-light">{siteConfig.contact.phoneDisplay}</a><a href={`mailto:${siteConfig.contact.email}`} className="mt-3 block break-all text-sm text-white/75 hover:text-copper-light">{siteConfig.contact.email}</a><div className="mt-7 border-t border-white/10 pt-6 text-xs leading-6 text-white/70">{fr ? "Les photos sont validées, nettoyées de leurs métadonnées et jointes au courriel de demande." : "Photos are validated, stripped of metadata and attached to the request email."}</div></aside>
    </div></section>
  </>;
}