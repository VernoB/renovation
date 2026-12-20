import { NextResponse, type NextRequest } from "next/server";
import { applySecurityHeaders, buildCsp, cspReportUri, isNonceCspEnabled } from "@/lib/csp";
import { preferredLocale } from "@/lib/preferred-locale";

const apiCsp = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";

function securityContext(request: NextRequest) {
  const isApi = request.nextUrl.pathname.startsWith("/api/");
  const nonce = !isApi && isNonceCspEnabled() ? crypto.randomUUID().replaceAll("-", "") : undefined;
  const csp = isApi ? apiCsp : buildCsp({
    nonce,
    isDev: process.env.NODE_ENV !== "production",
    reportUri: cspReportUri(),
  });
  return { nonce, csp };
}

export function proxy(request: NextRequest) {
  const { nonce, csp } = securityContext(request);

  // `/` has no locale prefix. Send visitors to `/en` or `/fr` without touching
  // sitemap, robots, API routes, or already-localized pages.
  if (request.nextUrl.pathname === "/") {
    const locale = preferredLocale(request.headers.get("accept-language"));
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    const redirectResponse = NextResponse.redirect(url, 307);
    applySecurityHeaders(redirectResponse.headers, csp);
    redirectResponse.headers.set("Vary", "Accept-Language");
    return redirectResponse;
  }

  const requestHeaders = new Headers(request.headers);
  if (nonce) requestHeaders.set("x-nonce", nonce);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  applySecurityHeaders(response.headers, csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/static|_next/image|_next/data|favicon.ico|icon.svg|apple-icon|opengraph-image|robots.txt|sitemap.xml|manifest.webmanifest).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};