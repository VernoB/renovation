"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCallback, useId, useRef, useState } from "react";
import type { Locale, Project, ProjectPhoto } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { projectPhotos } from "@/config/projects";
import { trackEvent } from "@/lib/analytics";

export function BeforeAfterSlider({ project, locale }: { project: Project; locale: Locale }) {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const m = getMessages(locale);
  const ready = project.status === "published" && project.beforeImage && project.afterImage;
  const aspectRatio = `${project.width} / ${project.height}`;

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  }, []);

  if (!ready) {
    return <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-dashed border-ink/20 bg-[#e9e5dc]" role="img" aria-label={`${project.title[locale]} — ${m.gallery.todo}`}>
      <div className="absolute inset-0 architectural-grid opacity-40" />
      <div className="absolute inset-0 grid place-items-center p-6 text-center">
        <div><span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-ink/15 bg-white/60"><svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 7h4l2-3h4l2 3h4v13H4V7Z" /><circle cx="12" cy="13" r="4" /></svg></span><p className="mt-4 text-xs font-extrabold tracking-[.14em] text-ink/65">{m.gallery.todo}</p><p className="mt-2 text-xs text-ink/70">1600 × 1200 · WEBP</p></div>
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1.5 text-[.65rem] font-extrabold tracking-wider">{m.gallery.before.toUpperCase()}</span>
      <span className="absolute right-4 top-4 rounded-full bg-ink px-3 py-1.5 text-[.65rem] font-extrabold tracking-wider text-white">{m.gallery.after.toUpperCase()}</span>
    </div>;
  }

  return <div className="relative">
    <div
      ref={frameRef}
      className="relative touch-none select-none overflow-hidden rounded-[1.4rem] bg-ink shadow-[0_24px_60px_rgba(23,33,31,.12)]"
      style={{ aspectRatio }}
      onDragStart={(event) => event.preventDefault()}
      onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); setDragging(true); updateFromClientX(event.clientX); }}
      onPointerMove={(event) => { if (dragging) updateFromClientX(event.clientX); }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <Image src={project.afterImage!} alt={project.afterAlt[locale]} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" loading="lazy" decoding="async" draggable={false} onDragStart={(event) => event.preventDefault()} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={project.beforeImage!} alt={project.beforeAlt[locale]} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" loading="lazy" decoding="async" draggable={false} onDragStart={(event) => event.preventDefault()} />
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,.3)]" style={{ left: `${position}%` }} aria-hidden="true"><span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-white shadow-xl"><svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg></span></div>
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1.5 text-[.65rem] font-extrabold tracking-wider text-white backdrop-blur">{m.gallery.before.toUpperCase()}</span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[.65rem] font-extrabold tracking-wider text-ink backdrop-blur">{m.gallery.after.toUpperCase()}</span>
      <label htmlFor={id} className="sr-only">{locale === "fr" ? `Comparer avant et après : ${project.title[locale]}` : `Compare before and after: ${project.title[locale]}`}</label>
      <input id={id} type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} className="before-after-range absolute inset-x-6 bottom-5 h-11 cursor-ew-resize opacity-0 focus-visible:opacity-100" aria-valuetext={`${Math.round(position)}% ${m.gallery.before}`} />
    </div>
  </div>;
}

function ProjectPhotoCard({ photo, locale, sizes, className = "" }: { photo: ProjectPhoto; locale: Locale; sizes: string; className?: string }) {
  const portrait = photo.height > photo.width;
  return <figure className={`overflow-hidden rounded-[1.4rem] border border-ink/10 bg-white ${className}`}>
    <div className="relative overflow-hidden bg-ink" style={{ aspectRatio: portrait ? "3 / 4" : "16 / 9" }}>
      <Image src={photo.src} alt={photo.alt[locale]} fill sizes={sizes} className={`object-cover ${portrait ? "object-[center_42%]" : "object-center"}`} loading="lazy" decoding="async" draggable={false} />
    </div>
    <figcaption className="p-6">
      <p className="font-extrabold tracking-tight">{photo.title[locale]}</p>
      <p className="mt-2 text-sm leading-7 text-ink/70">{photo.caption[locale]}</p>
    </figcaption>
  </figure>;
}

export function ProjectGallery({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const m = getMessages(locale);
  const craft = projectPhotos.find((photo) => photo.id === "cabinet-assembly");
  const door = projectPhotos.find((photo) => photo.id === "laser-door");
  const sink = projectPhotos.find((photo) => photo.id === "sink-detail");

  return <>
    <section id="gallery" className="section-y bg-paper" aria-labelledby="gallery-title">
      <div className="container-x">
        <div className="max-w-3xl"><p className="eyebrow mb-5 text-copper-dark">{m.gallery.eyebrow}</p><h2 id="gallery-title" className="display text-balance text-4xl leading-[1.06] sm:text-5xl">{m.gallery.title}</h2><p className="mt-6 max-w-2xl leading-8 text-ink/70">{m.gallery.body}</p></div>
        <div className="mt-14 grid gap-14">
          {projects.map((project, index) => <article key={project.id} className={`grid items-center gap-8 lg:grid-cols-2 ${index % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
            <BeforeAfterSlider project={project} locale={locale} />
            <div>
              <span className="inline-flex rounded-full border border-ink/10 bg-white px-3 py-1 text-[.62rem] font-bold uppercase tracking-wider text-ink/70">{project.serviceLabel[locale]}</span>
              <h3 className="display mt-4 text-3xl leading-tight sm:text-4xl">{project.title[locale]}</h3>
              <p className="mt-2 text-sm font-semibold text-ink/65">{project.location[locale]}</p>
              <p className="mt-4 text-base leading-8 text-ink/70">{project.summary[locale]}</p>
              <Link href={localizedPath(locale, `/booking?service=${project.service}`)} onClick={() => trackEvent("cta_estimate_click", { location: "gallery" })} className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-extrabold text-white">{m.gallery.similar}<ArrowRight size={16} /></Link>
            </div>
          </article>)}
        </div>
      </div>
    </section>
    {(craft || door || sink) && <section className="section-y bg-paper-light" aria-labelledby="craft-title">
      <div className="container-x">
        <p className="eyebrow mb-5 text-copper-dark">{m.gallery.craftEyebrow}</p>
        <h2 id="craft-title" className="display max-w-3xl text-4xl leading-tight sm:text-5xl">{m.gallery.craftTitle}</h2>
        <p className="mt-4 max-w-2xl leading-8 text-ink/70">{m.gallery.craftBody}</p>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2">
          {craft && <ProjectPhotoCard photo={craft} locale={locale} sizes="(max-width: 768px) 100vw, 50vw" />}
          {door && <ProjectPhotoCard photo={door} locale={locale} sizes="(max-width: 768px) 100vw, 50vw" />}
          {sink && <ProjectPhotoCard photo={sink} locale={locale} sizes="(max-width: 768px) 100vw, 100vw" className="md:col-span-2" />}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl border-l-2 border-copper pl-5 text-sm leading-7 text-ink/70">{m.gallery.note}</p>
          <Link href={localizedPath(locale, "/booking")} onClick={() => trackEvent("cta_estimate_click", { location: "craftsmanship" })} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-extrabold text-white">{m.gallery.similar}<ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>}
  </>;
}
