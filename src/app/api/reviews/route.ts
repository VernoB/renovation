import { NextResponse } from "next/server";
import { getGoogleReviews } from "@/lib/reviews";
import { getClientIp, securityLimits } from "@/lib/security";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const ip = getClientIp(request.headers);
  const rate = await rateLimit({ key: ip, limit: securityLimits.reviewsRate.limit, windowMs: securityLimits.reviewsRate.windowMs, prefix: "reviews" });
  if (!rate.allowed) {
    return NextResponse.json({ ok: false, code: rate.unavailable ? "RATE_LIMIT_UNAVAILABLE" : "RATE_LIMITED" }, {
      status: rate.unavailable ? 503 : 429,
      headers: {
        "Retry-After": String(rate.retryAfter),
        "RateLimit-Limit": String(rate.limit),
        "RateLimit-Remaining": String(rate.remaining),
        "X-RateLimit-Source": rate.source,
        "Cache-Control": "no-store",
      },
    });
  }
  const data = await getGoogleReviews();
  // Do not cache transient upstream failures; fall back to the clean local state.
  const cacheControl = data.error
    ? "no-store"
    : "public, s-maxage=21600, stale-while-revalidate=86400";
  return NextResponse.json({ ok: true, ...data }, { headers: { "Cache-Control": cacheControl } });
}