import Image from "next/image";
import type { Locale, ProjectPhoto as ProjectPhotoType } from "@/types/content";

export function FeaturedProjectPhoto({ photo, locale, sizes = "(max-width: 768px) 100vw, 50vw", priority = false, className = "" }: { photo: ProjectPhotoType; locale: Locale; sizes?: string; priority?: boolean; className?: string }) {
  const portrait = photo.height > photo.width;
  return <figure className={`overflow-hidden rounded-2xl border border-ink/10 bg-white ${className}`}>
    <div className="relative overflow-hidden bg-ink" style={{ aspectRatio: portrait ? "3 / 4" : "16 / 9" }}>
      <Image
        src={photo.src}
        alt={photo.alt[locale]}
        fill
        sizes={sizes}
        className={`object-cover ${portrait ? "object-[center_42%]" : "object-center"}`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    </div>
    <figcaption className="p-5">
      <p className="font-extrabold tracking-tight">{photo.title[locale]}</p>
      <p className="mt-2 text-sm leading-7 text-ink/70">{photo.caption[locale]}</p>
    </figcaption>
  </figure>;
}
