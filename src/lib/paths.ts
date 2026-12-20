import type { Locale, Service } from "@/types/content";
import { getService, serviceSlug } from "@/config/services";
import { localizedPath } from "@/messages";

export function servicePath(locale: Locale, service: Service) {
  return localizedPath(locale, `/services/${serviceSlug(service, locale)}`);
}

export function localServicePath(locale: Locale, citySlug: string, service: Service) {
  return localizedPath(locale, `/locations/${citySlug}/${serviceSlug(service, locale)}`);
}

export function bookingPath(locale: Locale, service?: Service | string) {
  const slug = typeof service === "string" ? service : service?.slug;
  return slug ? localizedPath(locale, `/booking?service=${slug}`) : localizedPath(locale, "/booking");
}

/** Map a locale-stripped path onto the equivalent path in the other language. */
export function translatePath(path: string, from: Locale, to: Locale) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const serviceMatch = clean.match(/^\/services\/([^/?#]+)/);
  if (serviceMatch) {
    const service = getService(serviceMatch[1]);
    if (service) return `/services/${serviceSlug(service, to)}`;
  }
  const localMatch = clean.match(/^\/locations\/([^/]+)\/([^/?#]+)/);
  if (localMatch) {
    const service = getService(localMatch[2]);
    if (service) return `/locations/${localMatch[1]}/${serviceSlug(service, to)}`;
  }
  void from;
  return clean === "/" ? "" : clean;
}
