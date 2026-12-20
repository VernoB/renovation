import { z } from "zod";
import { services } from "@/config/services";
import { cities } from "@/config/locations";

const serviceSlugs = services.map((service) => service.slug) as [string, ...string[]];
export const bookingSchema = z.object({
  projectType: z.enum(serviceSlugs),
  province: z.enum(["NB", "NS"]),
  city: z.string().trim().min(2).max(80),
  propertyType: z.enum(["residential", "commercial", "rental"]),
  details: z.string().trim().min(20).max(4000),
  area: z.union([z.literal(""), z.string().regex(/^\d{1,7}(\.\d{1,2})?$/)]).default(""),
  areaUnit: z.enum(["sqft", "sqm"]),
  timingType: z.enum(["estimate-call", "site-visit", "flexible"]),
  preferredDate: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]).default(""),
  preferredTime: z.union([z.literal(""), z.string().regex(/^\d{2}:\d{2}[–-]\d{2}:\d{2}$/)]).default(""),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(7).max(30).regex(/^[+()\d\s.-]+$/),
  consent: z.literal(true),
  website: z.string().max(200).optional().default(""),
  turnstileToken: z.string().max(2048).optional().default(""),
  locale: z.enum(["en", "fr"]),
}).superRefine((value, context) => {
  if (!cities.some((city) => city.name === value.city && city.province === value.province)) {
    context.addIssue({ code: "custom", path: ["city"], message: "City does not match province" });
  }
  if (value.preferredDate) {
    const date = new Date(`${value.preferredDate}T12:00:00Z`);
    if (Number.isNaN(date.getTime())) context.addIssue({ code: "custom", path: ["preferredDate"], message: "Invalid date" });
  }
});

export type ValidatedBooking = z.infer<typeof bookingSchema>;

export function createReference() {
  const date = new Date();
  const stamp = `${date.getUTCFullYear()}${String(date.getUTCMonth() + 1).padStart(2, "0")}${String(date.getUTCDate()).padStart(2, "0")}`;
  return `PG-${stamp}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
}