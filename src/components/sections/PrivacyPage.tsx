import type { Locale } from "@/types/content";
import { privacyContent } from "@/config/privacy";
import { PageHero } from "@/components/ui";
import { CtaBand } from "./HomeSections";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const content = privacyContent[locale];
  const fr = locale === "fr";
  return <>
    <PageHero eyebrow={fr ? "Protection des renseignements personnels" : "Personal information protection"} title={fr ? "Politique de confidentialité" : "Privacy policy"} body={content.intro} />
    <section className="bg-paper-light py-14 sm:py-20"><div className="container-x max-w-4xl">
      <p className="mb-10 text-sm font-semibold text-ink/65">{fr ? "Dernière mise à jour : 17 décembre 2026" : "Last updated: December 17, 2026"}</p>
      <div className="grid gap-10">{content.sections.map((section, index) => <section key={section.title} className="grid gap-4 border-t border-ink/10 pt-8 sm:grid-cols-[3rem_1fr]"><span className="text-xs font-bold tracking-widest text-copper-dark">{String(index + 1).padStart(2, "0")}</span><div><h2 className="text-2xl font-extrabold tracking-tight">{section.title}</h2>{section.body.map((paragraph, i) => <p key={i} className="mt-4 leading-8 text-ink/65">{paragraph}</p>)}</div></section>)}</div>
      <div className="mt-14 rounded-2xl bg-ink p-8 text-white"><h2 className="text-2xl font-extrabold">{fr ? "Une question sur vos renseignements?" : "Questions about your information?"}</h2><p className="mt-3 leading-7 text-white/75">{fr ? "Communiquez avec Brown Verno, personne-ressource pour la confidentialité." : "Contact Brown Verno, our privacy contact."}</p><a href="mailto:support@phanerooventures.com" className="mt-5 inline-block break-all font-bold text-copper-light">support@phanerooventures.com</a></div>
    </div></section>
    <CtaBand locale={locale} />
  </>;
}