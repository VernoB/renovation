export type CspOptions = {
  nonce?: string;
  isDev?: boolean;
  reportUri?: string;
};

/**
 * Content Security Policy builder.
 *
 * - Static mode (default): keeps SSG/CDN and adds SRI to Next.js bundles.
 *   Next.js requires inline bootstrap scripts in static mode, so
 *   'unsafe-inline' remains only on script-src. No 'unsafe-eval' in production.
 * - Nonce mode (CSP_NONCE_ENABLED=true): removes 'unsafe-inline' from
 *   script-src and uses a per-request nonce + strict-dynamic. Pages must be
 *   dynamically rendered (handled by the localized layouts).
 *
 * style-src-attr 'unsafe-inline' is required for React inline style attributes
 * (e.g. animation delays); it does not allow external stylesheets or <style>
 * injection in nonce mode.
 */
export function buildCsp({ nonce, isDev = false, reportUri }: CspOptions = {}): string {
  const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const gaScript = ga ? " https://www.googletagmanager.com" : "";
  const gaConnect = ga ? " https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com" : "";
  const gaImg = ga ? " https://www.google-analytics.com https://www.googletagmanager.com" : "";
  const scriptSrc = nonce
    ? `'self' 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com${gaScript}`
    : `'self' 'unsafe-inline' https://challenges.cloudflare.com${gaScript}`;
  const styleSrc = nonce ? `'self' 'nonce-${nonce}'` : "'self' 'unsafe-inline'";
  const report = reportUri?.trim();
  const securePublicUrl = process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://") ?? true;

  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    `script-src ${scriptSrc}${isDev ? " 'unsafe-eval'" : ""}`,
    "script-src-attr 'none'",
    `style-src ${styleSrc}`,
    "style-src-attr 'unsafe-inline'",
    `img-src 'self' data: blob:${gaImg}`,
    "font-src 'self' data:",
    `connect-src 'self' https://challenges.cloudflare.com${gaConnect}`,
    "frame-src https://challenges.cloudflare.com",
    "child-src 'none'",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "media-src 'self'",
    ...(!isDev && securePublicUrl ? ["upgrade-insecure-requests"] : []),
    ...(report ? [`report-uri ${report}`, "report-to csp-endpoint"] : []),
  ].join("; ");
}

export type SecurityHeader = { key: string; value: string };

export const baseSecurityHeaders: SecurityHeader[] = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=(), attribution-reporting=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "X-XSS-Protection", value: "0" },
];

export function isNonceCspEnabled() {
  // Nonce mode must be enabled at build time: static HTML cannot receive a
  // per-request nonce. This server-only build marker prevents a runtime-only
  // setting from emitting a nonce CSP that would block prerendered scripts.
  return process.env.CSP_NONCE_BUILD_ENABLED === "true";
}

export function cspReportUri() {
  const value = process.env.CSP_REPORT_URI?.trim();
  return value || undefined;
}

export function reportingEndpointsHeader() {
  const report = cspReportUri();
  if (!report) return null;
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.phanerooventures.com";
  try {
    return `csp-endpoint="${new URL(report, base).toString()}"`;
  } catch {
    return null;
  }
}

export function applySecurityHeaders(headers: Headers, csp?: string) {
  for (const header of baseSecurityHeaders) headers.set(header.key, header.value);
  if (csp) headers.set("Content-Security-Policy", csp);
  const reporting = reportingEndpointsHeader();
  if (reporting) headers.set("Reporting-Endpoints", reporting);
}