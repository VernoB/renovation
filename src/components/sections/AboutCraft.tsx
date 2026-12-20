import Image from "next/image";
import type { Locale } from "@/types/content";
import { getMessages } from "@/messages";
import { EstimateButton } from "@/components/ui";
import { getProjectPhoto } from "@/config/projects";

export function AboutCraft({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const photo = getProjectPhoto("cabinet-assembly");
  if (!photo) return null;
  return <section className="section-y bg-ink text-white" aria-labelledby="about-title">
    <div className="container-x grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
      <figure className="relative w-full overflow-hidden rounded-[1.6rem]">
        <div className="relative aspect-[3/4] w-full">
          <Image src={photo.src} alt={photo.alt[locale]} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-[center_38%]" />
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-sm leading-6 text-white/90">{photo.caption[locale]}</figcaption>
      </figure>
      <div>
        <p className="eyebrow mb-5 text-copper-light">{m.gallery.aboutEyebrow}</p>
        <h2 id="about-title" className="display text-4xl leading-[1.08] sm:text-5xl">{m.gallery.aboutTitle}</h2>
        <p className="mt-6 max-w-xl text-base leading-8 text-white/80">{m.gallery.aboutBody}</p>
        <div className="mt-8"><EstimateButton locale={locale} label={m.hero.primary} /></div>
      </div>
    </div>
  </section>;
}
