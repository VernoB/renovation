"use client";

import { createContext, useContext } from "react";
import type { ServiceSlug } from "@/types/content";

export type FormState = {
  projectType: ServiceSlug | ""; province: "NB" | "NS" | ""; city: string; cityOther: string;
  details: string; area: string; areaUnit: "sqft" | "sqm"; propertyType: "residential" | "commercial" | "rental" | "";
  budgetRange: "under-5k" | "5-15k" | "15-40k" | "40k-plus" | "unsure" | "";
  startWindow: "asap" | "1-month" | "1-3-months" | "3-plus" | "flexible" | "";
  photos: File[]; timingType: "estimate-call" | "site-visit" | "flexible";
  preferredDate: string; preferredTime: string; name: string; email: string; phone: string;
  consent: boolean; website: string; turnstileToken: string;
};

export const initialForm: FormState = { projectType: "", province: "", city: "", cityOther: "", details: "", area: "", areaUnit: "sqft", propertyType: "", budgetRange: "", startWindow: "", photos: [], timingType: "estimate-call", preferredDate: "", preferredTime: "", name: "", email: "", phone: "", consent: false, website: "", turnstileToken: "" };

export type BookingContextValue = { form: FormState; setForm: React.Dispatch<React.SetStateAction<FormState>> };
export const BookingContext = createContext<BookingContextValue | null>(null);
export function useBooking() { const value = useContext(BookingContext); if (!value) throw new Error("Booking context missing"); return value; }
