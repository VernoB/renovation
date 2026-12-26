import { siteConfig } from "@/config/site";
import { services } from "@/config/services";
import type { ValidatedBooking } from "./booking";
import { escapeHtml, sanitizeHeaderText } from "./security";

export type Attachment = { filename: string; content: Buffer };

function rows(booking: ValidatedBooking, locale: "en" | "fr") {
  const service = services.find((item) => item.slug === booking.projectType)?.title[locale] ?? booking.projectType;
  const city = booking.city === "Other" ? booking.cityOther : booking.city;
  const labels = locale === "fr"
    ? ["Service", "Lieu", "Type de propriété", "Budget", "Début souhaité", "Surface", "Moment souhaité", "Date", "Heure (Atlantique)", "Nom", "Courriel", "Téléphone"]
    : ["Service", "Location", "Property type", "Budget range", "Desired start", "Approximate area", "Preferred next step", "Date", "Time (Atlantic)", "Name", "Email", "Phone"];
  const values = [service, `${city}, ${booking.province}`, booking.propertyType, booking.budgetRange, booking.startWindow, booking.area ? `${booking.area} ${booking.areaUnit}` : "—", booking.timingType, booking.preferredDate || "—", booking.preferredTime || "—", booking.name, booking.email, booking.phone];
  return labels.map((label, index) => `<tr><th align="left" style="padding:8px 12px;border-bottom:1px solid #e7e2da;color:#5c6561;font-size:13px">${escapeHtml(label)}</th><td style="padding:8px 12px;border-bottom:1px solid #e7e2da;color:#17211f;font-size:14px">${escapeHtml(values[index])}</td></tr>`).join("");
}

export function internalEmail(booking: ValidatedBooking, reference: string, photoCount: number) {
  const locale = booking.locale;
  const title = locale === "fr" ? "Nouvelle demande de soumission" : "New estimate request";
  const safeDetails = escapeHtml(booking.details).replaceAll("\n", "<br />");
  const html = `<!doctype html><html><body style="margin:0;background:#f5f2ec;font-family:Arial,sans-serif"><div style="max-width:680px;margin:auto;padding:28px"><div style="background:#17211f;color:#fff;padding:24px;border-radius:14px 14px 0 0"><p style="margin:0;color:#d8916f;font-size:12px;letter-spacing:2px">PHANEROO RENOVATION INC.</p><h1 style="margin:10px 0 0;font-size:25px">${title}</h1></div><div style="background:#fff;padding:24px;border-radius:0 0 14px 14px"><p style="color:#5c6561">${locale === "fr" ? "Référence" : "Reference"}: <strong>${escapeHtml(reference)}</strong> · ${photoCount} photo(s)</p><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse">${rows(booking, locale)}</table><h2 style="font-size:16px;margin:24px 0 8px">${locale === "fr" ? "Détails du chantier" : "Project details"}</h2><div style="line-height:1.7;color:#2c3733;background:#f8f6f1;padding:16px;border-radius:8px">${safeDetails}</div></div></div></body></html>`;
  const text = `${title}\n${reference}\n\n${services.find((s) => s.slug === booking.projectType)?.title[locale]}\n${booking.name} <${booking.email}> ${booking.phone}\n${booking.city === "Other" ? booking.cityOther : booking.city}, ${booking.province}\n${booking.budgetRange} · ${booking.startWindow}\n\n${booking.details}`;
  return { subject: sanitizeHeaderText(`[${reference}] ${title} — ${booking.city === "Other" ? booking.cityOther : booking.city}`), html, text };
}

export function acknowledgementEmail(booking: ValidatedBooking, reference: string) {
  const fr = booking.locale === "fr";
  const title = fr ? "Nous avons bien reçu votre demande" : "We received your request";
  const body = fr
    ? `Bonjour ${booking.name},\n\nMerci d’avoir contacté Phaneroo Renovation Inc. Votre référence est ${reference}. Nous examinerons votre demande et ferons le suivi pour confirmer la prochaine étape. Une visite n’est pas confirmée tant que nous ne l’avons pas validée avec vous.\n\nPour toute question : (506) 871-6122 ou support@phanerooventures.com.`
    : `Hello ${booking.name},\n\nThank you for contacting Phaneroo Renovation Inc. Your reference is ${reference}. We will review your request and follow up to confirm the next step. A visit is not booked until we confirm it with you.\n\nQuestions: (506) 871-6122 or support@phanerooventures.com.`;
  const html = `<!doctype html><html><body style="margin:0;background:#f5f2ec;font-family:Arial,sans-serif"><div style="max-width:620px;margin:auto;padding:28px;background:#fff"><p style="color:#b7653d;font-weight:bold">PHANEROO RENOVATION INC.</p><h1 style="color:#17211f;font-size:26px">${title}</h1><p style="line-height:1.8;color:#46504c;white-space:pre-line">${escapeHtml(body)}</p><p style="margin-top:26px;color:#7a817e;font-size:12px">${fr ? "Ce courriel est un accusé de réception, pas une confirmation de rendez-vous." : "This email acknowledges receipt; it is not an appointment confirmation."}</p></div></body></html>`;
  return { subject: sanitizeHeaderText(`${title} · ${reference}`), text: body, html };
}

export function recipientAddress() {
  return process.env.BOOKING_TO_EMAIL || siteConfig.contact.email;
}