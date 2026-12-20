export type AnalyticsEvent = "phone_click" | "estimate_form_submit" | "cta_estimate_click";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function gaMeasurementId() {
  return process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
}

export function trackEvent(name: AnalyticsEvent, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  if (!gaMeasurementId() || typeof window.gtag !== "function") return;
  window.gtag("event", name, params ?? {});
}
