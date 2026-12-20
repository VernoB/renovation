import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import type { Locale } from "@/types/content";
import { localizedPath } from "@/messages";

export function ButtonLink({ href, children, variant = "primary", className = "", external = false }: { href: string; children: React.ReactNode; variant?: "primary" | "secondary" | "light" | "ghost"; className?: string; external?: boolean }) {
  const variants = {
    primary: "bg-copper text-white shadow-[0_10px_30px_rgba(183,101,61,.22)]",
    secondary: "border border-ink/20 text-ink hover:bg-ink hover:text-white",
    light: "bg-white text-ink hover:bg-paper",
    ghost: "border border-white/25 text-white hover:bg-white hover:text-ink",
  };
  const classes = `cta-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors ${variants[variant]} ${className}`;
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>{children}</a>;
  return <Link href={href} className={classes}>{children}</Link>;
}

export function EstimateButton({ locale, label, className = "", light = false }: { locale: Locale; label: string; className?: string; light?: boolean }) {
  return <ButtonLink href={localizedPath(locale, "/booking")} variant={light ? "light" : "primary"} className={className}>{label}<ArrowRight aria-hidden="true" size={17} /></ButtonLink>;
}

export function CallButton({ label, className = "", dark = false }: { label: string; className?: string; dark?: boolean }) {
  return <a href="tel:+15068716122" className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-bold transition-colors ${dark ? "border-white/25 text-white hover:bg-white hover:text-ink" : "border-ink/20 text-ink hover:bg-ink hover:text-white"} ${className}`}><Phone aria-hidden="true" size={17} />{label}</a>;
}

export function SectionHeading({ eyebrow, title, body, light = false, align = "left" }: { eyebrow: string; title: string; body?: string; light?: boolean; align?: "left" | "center" }) {
  return <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}>
    <p className={`eyebrow mb-5 ${light ? "text-copper" : "text-copper-dark"}`}>{eyebrow}</p>
    <h2 className={`display text-balance text-4xl leading-[1.06] sm:text-5xl lg:text-[3.65rem] ${light ? "text-white" : "text-ink"}`}>{title}</h2>
    {body && <p className={`mt-6 max-w-2xl text-base leading-8 sm:text-lg ${align === "center" ? "mx-auto" : ""} ${light ? "text-white/65" : "text-ink/65"}`}>{body}</p>}
  </div>;
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-ink/65">
    {items.map((item, index) => <span key={`${item.label}-${index}`} className="flex items-center gap-2">
      {index > 0 && <span aria-hidden="true">/</span>}
      {item.href ? <Link href={item.href} className="hover:text-copper-dark">{item.label}</Link> : <span aria-current="page" className="text-ink/80">{item.label}</span>}
    </span>)}
  </nav>;
}

export function PageHero({ eyebrow, title, body, children }: { eyebrow: string; title: string; body: string; children?: React.ReactNode }) {
  return <section className="hero-grain architectural-grid relative overflow-hidden bg-ink pb-16 pt-14 text-white sm:pb-24 sm:pt-20">
    <div aria-hidden="true" className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-copper/15 blur-[100px]" />
    <div className="container-x relative">
      <p className="eyebrow mb-6 text-copper-light">{eyebrow}</p>
      <h1 className="display text-balance max-w-5xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
      <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">{body}</p>
      {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
    </div>
  </section>;
}

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  return <div className="divide-y divide-ink/10 border-y border-ink/10">
    {items.map((item) => <details key={item.question} className="group py-5">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-2 text-left text-lg font-bold marker:hidden">
        {item.question}<span aria-hidden="true" className="text-2xl font-normal text-copper transition-transform group-open:rotate-45">+</span>
      </summary>
      <p className="max-w-3xl pb-2 pt-4 leading-8 text-ink/65">{item.answer}</p>
    </details>)}
  </div>;
}