"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, LoaderCircle, Phone, ShieldCheck } from "lucide-react";
import { getService, services } from "@/config/services";
import type { Locale, ServiceSlug } from "@/types/content";
import { bookingCopy } from "./copy";
import { BookingContext, initialForm, type FormState } from "./context";
import { ProjectStep, DetailsStep, TimingStep, ContactStep } from "./Steps";
import { trackEvent } from "@/lib/analytics";

export function BookingForm({ locale, initialService = "" }: { locale: Locale; initialService?: string }) {
  const t = bookingCopy[locale];
  const matched = getService(initialService);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({ ...initialForm, projectType: matched ? matched.slug : (services.some((s) => s.slug === initialService) ? initialService as ServiceSlug : "") });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState("");
  const [previews, setPreviews] = useState<string[]>([]);
  const reduced = useReducedMotion();
  const steps = locale === "fr" ? ["Projet", "Détails", "Moment", "Coordonnées"] : ["Project", "Details", "Timing", "Contact"];
  const value = useMemo(() => ({ form, setForm }), [form]);

  const validate = () => {
    setError("");
    if (step === 0 && (!form.projectType || !form.province || !form.city || !form.propertyType || (form.city === "Other" && form.cityOther.trim().length < 2))) { setError(t.errors.required); return false; }
    if (step === 1 && (form.details.trim().length < 20 || form.details.length > 4000 || !form.budgetRange || !form.startWindow)) { setError(t.errors.required); return false; }
    if (step === 3 && (form.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.phone.trim().length < 7 || !form.consent)) { setError(t.errors.required); return false; }
    return true;
  };
  const next = () => { if (validate()) setStep((s) => Math.min(3, s + 1)); };
  const back = () => { setError(""); setStep((s) => Math.max(0, s - 1)); };
  const addPhotos = (incoming: FileList | null) => {
    if (!incoming) return;
    const files = Array.from(incoming);
    const next = [...form.photos, ...files].slice(0, 5);
    if (files.some((f) => !["image/jpeg", "image/png", "image/webp"].includes(f.type) || f.size === 0 || f.size > 5 * 1024 * 1024) || form.photos.length + files.length > 5) { setError(t.errors.photos); return; }
    previews.forEach(URL.revokeObjectURL);
    setPreviews(next.map((f) => URL.createObjectURL(f)));
    setForm((c) => ({ ...c, photos: next })); setError("");
  };
  const removePhoto = (index: number) => {
    const next = form.photos.filter((_, i) => i !== index);
    previews.forEach(URL.revokeObjectURL);
    setPreviews(next.map((f) => URL.createObjectURL(f)));
    setForm((c) => ({ ...c, photos: next }));
  };
  const submit = async () => {
    if (!validate()) return;
    setSubmitting(true); setError("");
    try {
      const payload = new FormData();
      const { photos, ...fields } = form;
      payload.set("payload", JSON.stringify({ ...fields, locale }));
      photos.forEach((photo) => payload.append("photos", photo, photo.name));
      const response = await fetch("/api/booking", { method: "POST", body: payload });
      const result = await response.json() as { ok?: boolean; reference?: string; code?: string };
      if (response.ok && result.ok && result.reference) { trackEvent("estimate_form_submit"); setReference(result.reference); }
      else if (result.code === "EMAIL_NOT_CONFIGURED") setError(t.errors.unavailable);
      else if (result.code === "INVALID_IMAGE" || result.code === "IMAGE_PROCESSING_FAILED") setError(t.errors.photos);
      else setError(t.errors.server);
    } catch { setError(t.errors.server); } finally { setSubmitting(false); }
  };

  if (reference) return <SuccessPanel reference={reference} locale={locale} reset={() => { setReference(""); setStep(0); setForm(initialForm); setPreviews([]); }} />;

  return <BookingContext.Provider value={value}><div className="overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-xl">
    <StepHeader steps={steps} step={step} setStep={setStep} />
    <div className="p-5 sm:p-9 lg:p-12">
      <AnimatePresence mode="wait" initial={false}><motion.div key={step} initial={reduced ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={reduced ? undefined : { opacity: 0, x: -14 }} transition={{ duration: .22 }}>
        {step === 0 && <ProjectStep t={t} locale={locale} />}
        {step === 1 && <DetailsStep t={t} addPhotos={addPhotos} previews={previews} removePhoto={removePhoto} />}
        {step === 2 && <TimingStep t={t} />}
        {step === 3 && <ContactStep t={t} locale={locale} />}
      </motion.div></AnimatePresence>
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm((c) => ({ ...c, website: e.target.value }))} /></div>
      {error && <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      <FormFooter t={t} step={step} back={back} next={next} submit={submit} submitting={submitting} />
    </div>
  </div></BookingContext.Provider>;
}

function StepHeader({ steps, step, setStep }: { steps: string[]; step: number; setStep: (step: number) => void }) {
  return <div className="border-b border-ink/10 bg-paper-light px-5 py-6 sm:px-9"><div className="flex items-center">
    {steps.map((label, i) => <div key={label} className="flex flex-1 items-center last:flex-none">
      <button type="button" onClick={() => { if (i < step) setStep(i); }} disabled={i > step} className={`flex items-center gap-2 ${i <= step ? "text-ink" : "text-ink/70"}`}>
        <span className={`grid h-8 w-8 place-items-center rounded-full text-xs font-extrabold ${i < step ? "bg-ink text-white" : i === step ? "bg-copper text-white" : "border border-ink/15"}`}>{i < step ? <Check size={15} /> : i + 1}</span><span className="hidden text-xs font-bold sm:block">{label}</span>
      </button>{i < 3 && <span className={`mx-3 h-px flex-1 ${i < step ? "bg-ink/50" : "bg-ink/10"}`} />}
    </div>)}
  </div></div>;
}

function FormFooter({ t, step, back, next, submit, submitting }: { t: (typeof bookingCopy)[Locale]; step: number; back: () => void; next: () => void; submit: () => void; submitting: boolean }) {
  return <div className="mt-9 flex items-center justify-between gap-4 border-t border-ink/10 pt-6">
    <button type="button" onClick={back} disabled={step === 0 || submitting} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-bold disabled:opacity-0"><ArrowLeft size={17} />{t.back}</button>
    {step < 3 ? <button type="button" onClick={next} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-extrabold text-white">{t.next}<ArrowRight size={17} /></button> : <button type="button" onClick={submit} disabled={submitting} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-copper px-7 py-3 text-sm font-extrabold text-white disabled:opacity-60">{submitting ? <LoaderCircle className="animate-spin" size={18} /> : <ShieldCheck size={18} />}{submitting ? t.sending : t.submit}</button>}
  </div>;
}

function SuccessPanel({ reference, locale, reset }: { reference: string; locale: Locale; reset: () => void }) {
  const t = bookingCopy[locale];
  return <div className="rounded-3xl border border-ink/10 bg-white p-8 text-center sm:p-14" role="status">
    <CheckCircle2 className="mx-auto h-16 w-16 text-copper" strokeWidth={1.4} />
    <h2 className="display mt-7 text-4xl sm:text-5xl">{t.successTitle}</h2>
    <p className="mx-auto mt-5 max-w-xl leading-8 text-ink/70">{t.successBody}</p>
    <p className="mt-6 inline-flex rounded-full bg-paper px-5 py-2 text-sm font-bold">{t.reference}: <span className="ml-2 text-copper-dark">{reference}</span></p>
    <div className="mt-9 flex flex-wrap justify-center gap-3"><button type="button" onClick={reset} className="rounded-full border border-ink/20 px-6 py-3 text-sm font-bold">{t.sendAnother}</button><a href="tel:+15068716122" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white"><Phone size={16} />{t.callNow}</a></div>
  </div>;
}