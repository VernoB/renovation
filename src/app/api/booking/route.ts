import { NextResponse } from "next/server";
import { Resend } from "resend";
import { bookingSchema, createReference } from "@/lib/booking";
import { acknowledgementEmail, internalEmail, recipientAddress, type Attachment } from "@/lib/email";
import { getClientIp, hashForLog, isTrustedOrigin, secureImageName, securityLimits, stripImageMetadata, validateImageFile, verifyTurnstile } from "@/lib/security";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function json(body: Record<string, unknown>, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) return json({ ok: false, code: "ORIGIN_REJECTED" }, 403);
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > securityLimits.maxTotalRequestBytes) return json({ ok: false, code: "PAYLOAD_TOO_LARGE" }, 413);

  const ip = getClientIp(request.headers);
  const rate = await rateLimit({ key: ip, limit: securityLimits.bookingRate.limit, windowMs: securityLimits.bookingRate.windowMs, prefix: "booking" });
  if (!rate.allowed) {
    return json(
      { ok: false, code: rate.unavailable ? "RATE_LIMIT_UNAVAILABLE" : "RATE_LIMITED" },
      rate.unavailable ? 503 : 429,
      {
        "Retry-After": String(rate.retryAfter),
        "RateLimit-Limit": String(rate.limit),
        "RateLimit-Remaining": String(rate.remaining),
        "X-RateLimit-Source": rate.source,
      },
    );
  }

  let formData: FormData;
  try { formData = await request.formData(); } catch { return json({ ok: false, code: "INVALID_FORM" }, 400); }
  const rawPayload = formData.get("payload");
  if (typeof rawPayload !== "string" || rawPayload.length > 20_000) return json({ ok: false, code: "INVALID_PAYLOAD" }, 400);

  let parsedJson: unknown;
  try { parsedJson = JSON.parse(rawPayload); } catch { return json({ ok: false, code: "INVALID_JSON" }, 400); }
  const parsed = bookingSchema.safeParse(parsedJson);
  if (!parsed.success) return json({ ok: false, code: "VALIDATION_FAILED", fields: parsed.error.flatten().fieldErrors }, 422);
  const booking = parsed.data;

  // Honeypot: return a generic success without sending, denying useful bot feedback.
  if (booking.website) return json({ ok: true, reference: createReference() });
  if (!(await verifyTurnstile(booking.turnstileToken || null, ip))) return json({ ok: false, code: "CHALLENGE_FAILED" }, 403);

  const uploads = formData.getAll("photos").filter((entry): entry is File => entry instanceof File && entry.size > 0);
  if (uploads.length > securityLimits.maxImages) return json({ ok: false, code: "TOO_MANY_IMAGES" }, 422);

  const attachments: Attachment[] = [];
  try {
    for (const upload of uploads) {
      const check = await validateImageFile(upload);
      if (!check.valid || !check.mime || !check.extension) return json({ ok: false, code: "INVALID_IMAGE", reason: check.reason }, 422);
      const original = Buffer.from(await upload.arrayBuffer());
      const clean = await stripImageMetadata(original, check.mime);
      if (clean.length > securityLimits.maxImageBytes) return json({ ok: false, code: "IMAGE_TOO_LARGE_AFTER_PROCESSING" }, 422);
      attachments.push({ filename: secureImageName(check.extension), content: clean });
    }
  } catch {
    return json({ ok: false, code: "IMAGE_PROCESSING_FAILED" }, 422);
  }

  if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) return json({ ok: false, code: "EMAIL_NOT_CONFIGURED" }, 503);

  const reference = createReference();
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const internal = internalEmail(booking, reference, attachments.length);
    const acknowledgement = acknowledgementEmail(booking, reference);
    const from = process.env.RESEND_FROM_EMAIL;
    const internalResult = await resend.emails.send({
      from, to: recipientAddress(), replyTo: booking.email,
      subject: internal.subject, html: internal.html, text: internal.text,
      attachments: attachments.map((file) => ({ filename: file.filename, content: file.content })),
      tags: [{ name: "type", value: "estimate-request" }, { name: "locale", value: booking.locale }],
    });
    if (internalResult.error) throw new Error(internalResult.error.message);
    const ackResult = await resend.emails.send({
      from, to: booking.email, replyTo: recipientAddress(),
      subject: acknowledgement.subject, html: acknowledgement.html, text: acknowledgement.text,
      tags: [{ name: "type", value: "estimate-acknowledgement" }],
    });
    if (ackResult.error) console.warn(`Acknowledgement failed for ${hashForLog(booking.email)}: ${ackResult.error.name}`);
    return json({ ok: true, reference, photos: attachments.length });
  } catch (error) {
    console.error(`Booking delivery failed for ${hashForLog(ip)}`, error instanceof Error ? error.message : "Unknown error");
    return json({ ok: false, code: "DELIVERY_FAILED" }, 502);
  }
}

export function GET() {
  return json({ ok: false, code: "METHOD_NOT_ALLOWED" }, 405, { Allow: "POST" });
}