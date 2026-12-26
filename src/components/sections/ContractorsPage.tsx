import { ArrowRight, FileText, Mail } from "lucide-react";
import type { Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { siteConfig } from "@/config/site";
import { ButtonLink, EstimateButton, PageHero } from "@/components/ui";

export function ContractorsPage({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const m = getMessages(locale);
  const capabilities = fr
    ? ["Pose et réparation de gypse", "Peinture intérieure et préparation", "Planchers de bois franc, vinyle et stratifié", "Portes, plinthes, cadrages et finition", "Remise à neuf de logements et listes de déficiences", "Finition commerciale et multilogement"]
    : ["Drywall installation and repair", "Interior painting and preparation", "Hardwood, vinyl and laminate flooring", "Doors, baseboards, casing and finishing", "Unit turnovers and punch lists", "Commercial and multi-unit finishing"];
  const info = fr
    ? ["Plans ou lien sécurisé vers les documents", "Adresse et type de bâtiment", "Portée et forfaits attendus", "Dates cibles et contraintes connues", "Exigences d’accès, d’assurance et de chantier"]
    : ["Plan set or secure document link", "Address and building type", "Expected scope and finish packages", "Target dates and known constraints", "Access, insurance and site requirements"];
  return <>
    <PageHero eyebrow={fr ? "Entrepreneurs généraux et commercial" : "General contractors & commercial"} title={fr ? "Une portée claire. Une conversation directe." : "A clear scope. A direct conversation."} body={fr ? "Phaneroo Renovation Inc. accompagne les entrepreneurs généraux avec des services de finition intérieure au Nouveau-Brunswick et en Nouvelle-Écosse. Envoyez vos plans et vos contraintes : nous répondrons sur l’adéquation et les disponibilités réelles." : "Phaneroo Renovation Inc. supports general contractors with interior finishing services across New Brunswick and Nova Scotia. Send your plans and constraints; we will respond with fit and actual availability."}>
      <ButtonLink href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(fr ? "Plans pour examen" : "Plans for review")}`} variant="primary" external>{m.contractors.email}<Mail size={17} /></ButtonLink>
      <ButtonLink href={localizedPath(locale, "/booking")} variant="ghost">{m.common.estimate}<ArrowRight size={17} /></ButtonLink>
    </PageHero>
    <section className="section-y bg-paper-light"><div className="container-x grid gap-14 lg:grid-cols-2">
      <div><p className="eyebrow mb-5 text-copper-dark">{fr ? "Capacités" : "Capabilities"}</p><h2 className="display text-4xl sm:text-5xl">{fr ? "Forfaits de finition coordonnés" : "Coordinated finishing packages"}</h2><div className="mt-9 grid gap-3">{capabilities.map((item) => <div key={item} className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white p-4"><Check className="mt-0.5 shrink-0 text-copper" size={19} /><span className="font-semibold">{item}</span></div>)}</div></div>
      <div className="rounded-3xl bg-ink p-8 text-white sm:p-10"><FileText className="h-9 w-9 text-copper" strokeWidth={1.4} /><h2 className="display mt-7 text-4xl">{fr ? "Ce qu’il faut envoyer" : "What to include"}</h2><p className="mt-4 leading-8 text-white/75">{fr ? "Un premier courriel complet réduit les allers-retours et permet une discussion utile sur la portée." : "A complete first email reduces back-and-forth and makes the scope conversation more useful."}</p><ul className="mt-7 grid gap-4">{info.map((item) => <li key={item} className="flex gap-3 text-sm leading-7 text-white/75"><span className="text-copper-light">—</span>{item}</li>)}</ul><a href={`mailto:${siteConfig.contact.email}`} className="mt-8 inline-flex break-all rounded-full bg-white px-6 py-3 text-sm font-bold text-ink">{siteConfig.contact.email}</a></div>
    </div></section>
    <section className="bg-ink py-16 text-white"><div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h2 className="display text-3xl sm:text-4xl">{fr ? "Un projet à chiffrer?" : "Have a project to price?"}</h2><p className="mt-3 text-white/75">{fr ? "Envoyez les plans, la portée et l’échéancier cible." : "Send the plans, scope and target schedule."}</p></div><EstimateButton locale={locale} label={m.common.estimate} /></div></section>
  </>;
}

import { Check } from "lucide-react";