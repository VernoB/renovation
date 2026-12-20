"use client";

import { CalendarDays, CheckCircle2, ImagePlus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { bookingCities } from "@/config/locations";
import { services } from "@/config/services";
import type { Locale } from "@/types/content";
import { useBooking, type FormState } from "./context";
import { TurnstileField } from "./TurnstileField";
import type { BookingCopy } from "./copy";

export function FieldLabel({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) { return <label htmlFor={htmlFor} className="mb-2 block text-sm font-bold">{children}</label>; }

const featuredOrder = ["basement-renovation", "kitchen-cabinet-installation", "bathroom-renovation", "drywall", "painting", "renovation-turnovers", "flooring", "trim-carpentry", "gc-commercial"] as const;

export function ProjectStep({ t, locale }: { t: BookingCopy; locale: Locale }) {
  const { form, setForm } = useBooking();
  const ordered = featuredOrder.map((slug) => services.find((service) => service.slug === slug)).filter((service) => service !== undefined);
  return <div><h2 className="text-2xl font-extrabold sm:text-3xl">{t.projectType}</h2><p className="mt-3 text-sm leading-7 text-ink/65">{t.intro}</p>
    <div className="mt-8 grid gap-3 sm:grid-cols-2">{ordered.map((service) => <button type="button" key={service.slug} onClick={() => setForm((c) => ({ ...c, projectType: service.slug }))} className={`rounded-2xl border p-5 text-left ${form.projectType === service.slug ? "border-copper bg-copper/5 ring-2 ring-copper/20" : "border-ink/10 hover:border-copper/50"}`}><span className="flex items-center justify-between gap-3 font-extrabold">{service.title[locale]}{form.projectType === service.slug && <CheckCircle2 size={19} className="text-copper" />}</span><span className="mt-2 block text-xs leading-6 text-ink/65">{service.short[locale]}</span></button>)}</div>
    <div className="mt-8 grid gap-5 sm:grid-cols-2">
      <div><FieldLabel htmlFor="propertyType">{t.propertyType} *</FieldLabel><select id="propertyType" className="input-base" value={form.propertyType} onChange={(e) => setForm((c) => ({ ...c, propertyType: e.target.value as FormState["propertyType"] }))}><option value="">{t.select}</option><option value="residential">{t.residential}</option><option value="commercial">{t.commercial}</option><option value="rental">{t.rental}</option></select></div>
      <div><FieldLabel htmlFor="city">{t.city} *</FieldLabel><select id="city" className="input-base" value={form.city} onChange={(e) => {
        const city = e.target.value;
        const match = bookingCities.find((item) => item.name === city);
        setForm((c) => ({ ...c, city, cityOther: city === "Other" ? c.cityOther : "", province: match?.province ?? (city === "Other" ? c.province : "") }));
      }}><option value="">{t.select}</option>{bookingCities.map((city) => <option key={city.name} value={city.name}>{city.name}</option>)}<option value="Other">{t.other}</option></select></div>
      {form.city === "Other" && <>
        <div><FieldLabel htmlFor="province">{t.province} *</FieldLabel><select id="province" className="input-base" value={form.province} onChange={(e) => setForm((c) => ({ ...c, province: e.target.value as FormState["province"] }))}><option value="">{t.select}</option><option value="NB">{t.nb}</option><option value="NS">{t.ns}</option></select></div>
        <div><FieldLabel htmlFor="cityOther">{t.cityOther} *</FieldLabel><input id="cityOther" className="input-base" maxLength={80} value={form.cityOther} onChange={(e) => setForm((c) => ({ ...c, cityOther: e.target.value }))} /></div>
      </>}
    </div>
  </div>;
}

export function DetailsStep({ t, addPhotos, previews, removePhoto }: { t: BookingCopy; addPhotos: (files: FileList | null) => void; previews: string[]; removePhoto: (index: number) => void }) {
  const { form, setForm } = useBooking();
  return <div><h2 className="text-2xl font-extrabold sm:text-3xl">{t.details}</h2>
    <div className="mt-8"><FieldLabel htmlFor="details">{t.details} *</FieldLabel><textarea id="details" rows={6} maxLength={4000} className="input-base resize-y" placeholder={t.placeholder} value={form.details} onChange={(e) => setForm((c) => ({ ...c, details: e.target.value }))} /><p className="mt-2 text-right text-xs text-ink/70">{form.details.length}/4000</p></div>
    <div className="mt-5 grid gap-5 sm:grid-cols-2">
      <div><FieldLabel htmlFor="budgetRange">{t.budget} *</FieldLabel><select id="budgetRange" className="input-base" value={form.budgetRange} onChange={(e) => setForm((c) => ({ ...c, budgetRange: e.target.value as FormState["budgetRange"] }))}><option value="">{t.select}</option>{Object.entries(t.budgetOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>
      <div><FieldLabel htmlFor="startWindow">{t.startWindow} *</FieldLabel><select id="startWindow" className="input-base" value={form.startWindow} onChange={(e) => setForm((c) => ({ ...c, startWindow: e.target.value as FormState["startWindow"] }))}><option value="">{t.select}</option>{Object.entries(t.startOptions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>
    </div>
    <div className="mt-5 grid grid-cols-[1fr_8rem] gap-4"><div><FieldLabel htmlFor="area">{t.area}</FieldLabel><input id="area" type="number" min="0" max="1000000" className="input-base" value={form.area} onChange={(e) => setForm((c) => ({ ...c, area: e.target.value }))} /></div><div><FieldLabel htmlFor="areaUnit">{t.unit}</FieldLabel><select id="areaUnit" className="input-base" value={form.areaUnit} onChange={(e) => setForm((c) => ({ ...c, areaUnit: e.target.value as "sqft" | "sqm" }))}><option value="sqft">{t.sqft}</option><option value="sqm">{t.sqm}</option></select></div></div>
    <fieldset className="mt-8"><legend className="text-sm font-bold">{t.photos}</legend><p className="mt-2 text-xs leading-6 text-ink/65">{t.photoHelp}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{previews.map((preview, i) => <div key={preview} className="relative aspect-square overflow-hidden rounded-xl border border-ink/10 bg-paper"><Image src={preview} alt="" fill unoptimized className="object-cover" /><button type="button" onClick={() => removePhoto(i)} aria-label={`${t.remove} ${i + 1}`} className="absolute right-2 top-2 grid h-9 w-9 place-items-center rounded-full bg-ink/80 text-white"><X size={17} /></button></div>)}
        {form.photos.length < 5 && <label className="grid aspect-square cursor-pointer place-items-center rounded-xl border border-dashed border-ink/25 bg-paper-light p-3 text-center hover:border-copper"><input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} /><span><ImagePlus className="mx-auto h-7 w-7 text-copper" /><span className="mt-2 block text-xs font-bold">{t.addPhotos}</span></span></label>}
      </div>
    </fieldset>
  </div>;
}
export function TimingStep({ t }: { t: BookingCopy }) {
  const { form, setForm } = useBooking();
  const choices = [{ value: "estimate-call", label: t.call }, { value: "site-visit", label: t.visit }, { value: "flexible", label: t.flexible }] as const;
  return <div><h2 className="text-2xl font-extrabold sm:text-3xl">{t.timing}</h2>
    <div className="mt-8 grid gap-3">{choices.map((choice) => <button type="button" key={choice.value} onClick={() => setForm((c) => ({ ...c, timingType: choice.value }))} className={`flex items-center gap-4 rounded-2xl border p-5 text-left font-bold ${form.timingType === choice.value ? "border-copper bg-copper/5 ring-2 ring-copper/20" : "border-ink/10"}`}><CalendarDays className={form.timingType === choice.value ? "text-copper" : "text-ink/35"} size={22} />{choice.label}</button>)}</div>
    <div className="mt-8 grid gap-5 sm:grid-cols-2"><div><FieldLabel htmlFor="preferredDate">{t.date}</FieldLabel><input id="preferredDate" type="date" min={new Date().toISOString().split("T")[0]} className="input-base" value={form.preferredDate} onChange={(e) => setForm((c) => ({ ...c, preferredDate: e.target.value }))} /></div><div><FieldLabel htmlFor="preferredTime">{t.time}</FieldLabel><select id="preferredTime" className="input-base" value={form.preferredTime} onChange={(e) => setForm((c) => ({ ...c, preferredTime: e.target.value }))}><option value="">{t.select}</option><option value="08:00–10:00">08:00–10:00</option><option value="10:00–12:00">10:00–12:00</option><option value="12:00–14:00">12:00–14:00</option><option value="14:00–16:00">14:00–16:00</option><option value="16:00–18:00">16:00–18:00</option></select></div></div>
    <p className="mt-4 text-xs leading-6 text-ink/65">{t.timeNote}</p>
  </div>;
}

export function ContactStep({ t, locale }: { t: BookingCopy; locale: Locale }) {
  const { form, setForm } = useBooking();
  const cityLabel = form.city === "Other" ? form.cityOther : form.city;
  return <div><h2 className="text-2xl font-extrabold sm:text-3xl">{t.contact}</h2>
    <div className="mt-8 grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2"><FieldLabel htmlFor="name">{t.name} *</FieldLabel><input id="name" autoComplete="name" maxLength={120} className="input-base" value={form.name} onChange={(e) => setForm((c) => ({ ...c, name: e.target.value }))} /></div>
      <div><FieldLabel htmlFor="email">{t.email} *</FieldLabel><input id="email" type="email" autoComplete="email" maxLength={254} className="input-base" value={form.email} onChange={(e) => setForm((c) => ({ ...c, email: e.target.value }))} /></div>
      <div><FieldLabel htmlFor="phone">{t.phone} *</FieldLabel><input id="phone" type="tel" autoComplete="tel" maxLength={30} className="input-base" value={form.phone} onChange={(e) => setForm((c) => ({ ...c, phone: e.target.value }))} /></div>
    </div>
    <label className="mt-7 flex cursor-pointer items-start gap-3 rounded-xl bg-paper p-4 text-sm leading-7"><input type="checkbox" className="mt-1.5 h-5 w-5 shrink-0 accent-[#b7653d]" checked={form.consent} onChange={(e) => setForm((c) => ({ ...c, consent: e.target.checked }))} /><span>{t.consent} <Link href={`/${locale}/privacy`} target="_blank" className="font-bold text-copper-dark underline underline-offset-4">{t.privacy}</Link> *</span></label>
    <TurnstileField />
    <div className="mt-8 rounded-2xl border border-ink/10 p-5"><h3 className="font-extrabold">{t.review}</h3><dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
      <div><dt className="text-ink/65">{t.project}</dt><dd className="mt-1 font-bold">{services.find((s) => s.slug === form.projectType)?.title[locale]} · {cityLabel}, {form.province}</dd></div>
      <div><dt className="text-ink/65">{t.timingLabel}</dt><dd className="mt-1 font-bold">{form.timingType === "site-visit" ? t.visit : form.timingType === "flexible" ? t.flexible : t.call}</dd></div>
      <div><dt className="text-ink/65">{t.budget}</dt><dd className="mt-1 font-bold">{form.budgetRange ? t.budgetOptions[form.budgetRange] : "—"}</dd></div>
      <div><dt className="text-ink/65">{t.photos}</dt><dd className="mt-1 font-bold">{form.photos.length} {t.files}</dd></div>
      <div><dt className="text-ink/65">{t.contactLabel}</dt><dd className="mt-1 font-bold">{form.name}</dd></div>
    </dl></div>
  </div>;
}
