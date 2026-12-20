import { NextResponse } from "next/server";
import { getClientIp } from "@/lib/security";
import { getRateLimitStatus, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REPORT_BYTES = 16 * 1024;

function truncate(value: unknown, max = 300) {
  return String(value ?? "").replace(/[\r\n\0]+/g, " ").slice(0, max);
}

function sanitizeReportUrl(value: unknown) {
  const raw = truncate(value, 500);
  if (!raw) return "";
  try {
    const url = new URL(raw);
    return truncate(`${url.origin}${url.pathname}`, 500);
  } catch {
    return raw;
  }
}

async function readBodyWithLimit(request: Request, limit: number): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return text;
  } finally {
    reader.releaseLock();
  }
}

/** Privacy-conscious CSP violation collector. Configure CSP_REPORTS_ENABLED=true. */
export async function POST(request: Request) {
  if (process.env.CSP_REPORTS_ENABLED !== "true") return new NextResponse(null, { status: 204 });
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_REPORT_BYTES) return new NextResponse(null, { status: 413 });
  const ip = getClientIp(request.headers);
  const rate = await rateLimit({ key: ip, limit: 60, windowMs: 15 * 60 * 1000, prefix: "csp-report" });
  if (!rate.allowed) return new NextResponse(null, { status: rate.unavailable ? 503 : 429, headers: { "Retry-After": String(rate.retryAfter) } });

  try {
    const text = await readBodyWithLimit(request, MAX_REPORT_BYTES);
    if (text === null) return new NextResponse(null, { status: 413 });
    const body = JSON.parse(text) as unknown;
    const reports = Array.isArray(body) ? body : [body];
    for (const report of reports.slice(0, 5)) {
      const record = (report && typeof report === "object" ? report : {}) as Record<string, unknown>;
      const csp = (record["csp-report"] && typeof record["csp-report"] === "object" ? record["csp-report"] : record) as Record<string, unknown>;
      console.warn(JSON.stringify({
        type: "csp-violation",
        document: sanitizeReportUrl(csp["document-uri"] ?? record.documentURL),
        directive: truncate(csp["violated-directive"] ?? csp.effectiveDirective ?? record.effectiveDirective),
        blocked: sanitizeReportUrl(csp["blocked-uri"] ?? record.blockedURL),
        disposition: truncate(csp.disposition ?? record.disposition),
      }));
    }
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}

export async function GET() {
  if (process.env.CSP_STATUS_ENDPOINT_ENABLED !== "true") return NextResponse.json({ ok: false }, { status: 404 });
  return NextResponse.json({ ok: true, rateLimit: getRateLimitStatus() }, { headers: { "Cache-Control": "no-store" } });
}