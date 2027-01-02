import { createHash, randomUUID } from "node:crypto";
import { resolveSiteUrl } from "@/config/site";

export const securityLimits = {
  maxImages: 5,
  maxImageBytes: 5 * 1024 * 1024,
  maxTotalRequestBytes: 28 * 1024 * 1024,
  bookingRate: { limit: 5, windowMs: 15 * 60 * 1000 },
  reviewsRate: { limit: 30, windowMs: 15 * 60 * 1000 },
} as const;

const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp"] as const;
type AllowedMime = (typeof ALLOWED_MIME)[number];

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export function sanitizeHeaderText(value: string) {
  return value.replace(/[\r\n\0]+/g, " ").trim().slice(0, 250);
}

export function getClientIp(headers: Headers): string {
  // Trust proxy headers only when the platform/proxy is explicitly trusted.
  const trustProxy = process.env.TRUST_PROXY_HEADERS === "true" || process.env.VERCEL === "1";
  if (!trustProxy) return "unknown";

  const platformIp = headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (platformIp) return platformIp;
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;
  return headers.get("x-real-ip")?.trim() || "unknown";
}

export function isTrustedOrigin(request: Request): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const allowed = new Set<string>([
    "https://phaneroorenovation.com",
    "https://www.phaneroorenovation.com",
    "https://phaneroogroup.com",
    "https://www.phaneroogroup.com",
    "https://phanerooventures.com",
    "https://www.phanerooventures.com",
  ]);
  try {
    allowed.add(new URL(resolveSiteUrl()).origin);
    // Same-origin requests are valid for the current deployment (including Vercel previews).
    allowed.add(new URL(request.url).origin);
    if (origin) return allowed.has(new URL(origin).origin);
    if (referer) return allowed.has(new URL(referer).origin);
    return false;
  } catch {
    return false;
  }
}

export function hashForLog(value: string) {
  return createHash("sha256").update(value).digest("hex").slice(0, 12);
}

/** Check both the declared type and file signatures (magic bytes). */
export async function validateImageFile(file: File): Promise<{ valid: boolean; mime?: AllowedMime; extension?: string; reason?: string }> {
  if (!ALLOWED_MIME.includes(file.type as AllowedMime)) return { valid: false, reason: "Unsupported MIME type" };
  if (file.size === 0 || file.size > securityLimits.maxImageBytes) return { valid: false, reason: "Invalid image size" };
  const bytes = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const isPng = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a;
  const isWebp = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;
  const detected: AllowedMime | null = isJpeg ? "image/jpeg" : isPng ? "image/png" : isWebp ? "image/webp" : null;
  if (!detected || detected !== file.type) return { valid: false, reason: "MIME type does not match image signature" };
  return { valid: true, mime: detected, extension: detected === "image/jpeg" ? "jpg" : detected === "image/png" ? "png" : "webp" };
}

export function secureImageName(extension: string) {
  return `${randomUUID()}.${extension}`;
}

/** Strip metadata by re-encoding supported raster images. SVG is never accepted. */
export async function stripImageMetadata(buffer: Buffer, mime: AllowedMime): Promise<Buffer> {
  const sharp = (await import("sharp")).default;
  const image = sharp(buffer, { limitInputPixels: 40_000_000, animated: false }).rotate();
  if (mime === "image/jpeg") return image.jpeg({ quality: 88, mozjpeg: true }).toBuffer();
  if (mime === "image/png") return image.png({ compressionLevel: 9 }).toBuffer();
  return image.webp({ quality: 88 }).toBuffer();
}

export async function verifyTurnstile(token: string | null, remoteIp: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token || token.length > 2048) return false;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ secret, response: token, remoteip: remoteIp }), signal: controller.signal, cache: "no-store" });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch { return false; } finally { clearTimeout(timeout); }
}