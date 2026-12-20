import { NextResponse, type NextRequest } from "next/server";
import { applySecurityHeaders, buildCsp, cspReportUri, isNonceCspEnabled } from "@/lib/csp";

const apiCsp = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";

export function proxy(request: NextRequest) {
  const isApi = request.nextUrl.pathname.startsWith("/api/");
  const nonce = !isApi && isNonceCspEnabled() ? crypto.randomUUID().replaceAll("-", "") : undefined;
  const csp = isApi ? apiCsp : buildCsp({
    nonce,
    isDev: process.env.NODE_ENV !== "production",
    reportUri: cspReportUri(),
  });

  const requestHeaders = new Headers(request.headers);
  if (nonce) requestHeaders.set("x-nonce", nonce);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  applySecurityHeaders(response.headers, csp);
  return response;
}

export const config = {
  matcher: [
    {
      source: "/((?!_next/static|_next/image|_next/data|favicon.ico|opengraph-image|robots.txt|sitemap.xml).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};