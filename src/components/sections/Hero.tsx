import Image from "next/image";
import type { Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { EstimateButton, ButtonLink } from "@/components/ui";

const HERO_IMAGE = "/images/before-after/basement-bathroom-renovation-after-moncton-nb.webp";

export function Hero({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const fr = locale === "fr";
  return <section className="relative -mt-[5.2rem] overflow-hidden bg-ink text-white">
    <div className="grid lg:min-h-[100svh] lg:grid-cols-[1.05fr_.95fr]">
      <div className="relative order-1 min-h-[36vh] sm:min-h-[42vh] lg:order-2 lg:min-h-full">
        <Image
          src={HERO_IMAGE}
          alt={fr ? "Salle de bain de sous-sol rénovée près de Moncton, au Nouveau-Brunswick : douche en coin vitrée, vanité blanche, toilette et plancher carrelé." : "Finished basement bathroom renovation near Moncton, New Brunswick: corner glass shower, white vanity, toilet and tiled floor."}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover object-[center_42%]"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-ink/20 lg:to-ink/55" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <p className="inline-flex rounded-full bg-black/55 px-3 py-1.5 text-[.65rem] font-extrabold uppercase tracking-wider text-white backdrop-blur">{fr ? "Réalisation réelle · Grand Moncton" : "Real project · Greater Moncton"}</p>
          <p className="mt-3 max-w-md text-sm font-semibold leading-6 text-white">{fr ? "Rénovation complète d’une salle de bain au sous-sol" : "Complete basement bathroom renovation"}</p>
        </div>
      </div>
      <div className="hero-grain architectural-grid relative order-2 flex flex-col justify-end px-0 pb-24 pt-8 sm:pb-16 lg:order-1 lg:justify-center lg:pb-12 lg:pt-[6.5rem]">
        <div aria-hidden="true" className="absolute -left-36 top-16 h-[28rem] w-[28rem] rounded-full bg-sage/10 blur-[120px]" />
        <div className="container-x relative lg:ml-[max(1rem,calc((100vw-80rem)/2))] lg:mr-10 lg:w-auto">
          <p className="hero-enter eyebrow flex items-center gap-3 text-copper-light"><span className="h-px w-10 bg-copper-light" />{m.hero.eyebrow}</p>
          <h1 className="display mt-4 text-[clamp(1.85rem,4.4vw,3.55rem)] leading-[1.08] tracking-[-.04em] lg:mt-5">{m.hero.title.split("\n").map((line, i) => <span key={i} className="block overflow-hidden pb-1.5"><span className={`hero-enter block ${i ? "hero-enter-delay-1" : ""}`}>{line}</span></span>)}</h1>
          <div className="hero-line-enter mt-4 h-px max-w-xl bg-gradient-to-r from-copper to-transparent" />
          <div className="hero-enter hero-enter-delay-3 mt-5 flex flex-wrap gap-3">
            <EstimateButton locale={locale} label={m.hero.primary} />
            <ButtonLink href={localizedPath(locale, "/portfolio")} variant="ghost">{m.hero.secondary}</ButtonLink>
          </div>
          <p className="hero-enter hero-enter-delay-2 mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">{m.hero.body}</p>
          <p className="mt-5 hidden items-center gap-3 border-t border-white/10 pt-4 text-xs text-white/75 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-copper" />{m.hero.proof}</p>
        </div>
      </div>
    </div>
  </section>;
}
