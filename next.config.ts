import type { NextConfig } from "next";
import { baseSecurityHeaders, buildCsp, reportingEndpointsHeader } from "./src/lib/csp";

const isProduction = process.env.NODE_ENV === "production";
const nonceBuildEnabled = isProduction && process.env.CSP_NONCE_ENABLED === "true";
const csp = buildCsp({ isDev: !isProduction, reportUri: process.env.CSP_REPORT_URI });
const reportingEndpoint = reportingEndpointsHeader();
const staticResourceCsp = "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: { formats: ["image/avif", "image/webp"], remotePatterns: [] },
  env: {
    // Server-only build marker. It prevents enabling nonce CSP at runtime over
    // prerendered HTML that was generated without a nonce.
    CSP_NONCE_BUILD_ENABLED: nonceBuildEnabled ? "true" : "false",
  },
  experimental: isProduction && process.env.CSP_SRI_DISABLED !== "true" ? { sri: { algorithm: "sha256" } } : undefined,
  async redirects() {
    return [
      { source: "/pricing", destination: "/en/booking", statusCode: 301 },
      { source: "/en/pricing", destination: "/en/booking", statusCode: 301 },
      { source: "/fr/pricing", destination: "/fr/booking", statusCode: 301 },
      { source: "/services/art-direction", destination: "/en/services", statusCode: 301 },
      { source: "/en/services/art-direction", destination: "/en/services", statusCode: 301 },
      { source: "/fr/services/art-direction", destination: "/fr/services", statusCode: 301 },
      { source: "/portfolio", destination: "/en/portfolio", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          ...baseSecurityHeaders,
          { key: "Content-Security-Policy", value: csp },
          ...(reportingEndpoint ? [{ key: "Reporting-Endpoints", value: reportingEndpoint }] : []),
        ],
      },
      { source: "/robots.txt", headers: [{ key: "Content-Security-Policy", value: staticResourceCsp }] },
      { source: "/sitemap.xml", headers: [{ key: "Content-Security-Policy", value: staticResourceCsp }] },
      { source: "/manifest.webmanifest", headers: [{ key: "Content-Security-Policy", value: staticResourceCsp }] },
    ];
  },
};

export default nextConfig;
