import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/types/content";
import { getMessages, localizedPath } from "@/messages";
import { services } from "@/config/services";
import { FaqList } from "@/components/ui";

export function homeFaqs(locale: Locale) {
  return getMessages(locale).faq.items.map((item) => ({ question: item.question, answer: item.answer }));
}

export function FaqSection({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const faqs = homeFaqs(locale);
  return <section id="faq" aria-labelledby="faq-heading" className="section-y bg-paper"><div className="container-x grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow mb-5 text-copper-dark">FAQ</p><h2 id="faq-heading" className="display text-4xl sm:text-5xl">{m.faq.title}</h2><p className="mt-5 leading-8 text-ink/65">{m.faq.body}</p></div><FaqList items={faqs} /></div></section>;
}

export function ServiceLinks({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return <section className="bg-ink py-16 text-white"><div className="container-x"><p className="eyebrow text-center text-white/70">{fr ? "Nos services, près de chez vous" : "Our services, close to home"}</p><div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3">{services.map((service) => <Link key={service.slug} href={localizedPath(locale, `/services/${service.slugs[locale]}`)} className="group inline-flex items-center gap-2 text-sm text-white/75 hover:text-copper-light">{service.title[locale]}<ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></Link>)}</div></div></section>;
}

export function ProcessSection({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  return <section className="section-y bg-paper-light"><div className="container-x"><div className="max-w-3xl"><p className="eyebrow mb-5 text-copper-dark">{m.process.eyebrow}</p><h2 className="display text-4xl sm:text-5xl">{m.process.title}</h2></div><div className="mt-14 grid gap-5 md:grid-cols-3">{m.process.steps.map((step, index) => <article key={step.title} className="rounded-2xl border border-ink/10 bg-white p-8"><span className="display text-6xl text-ink/60">0{index + 1}</span><h3 className="mt-7 text-xl font-extrabold">{step.title}</h3><p className="text-sm text-ink/65">{step.body}</p></article>)}</div></div></section>;
}