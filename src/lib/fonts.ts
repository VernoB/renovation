import { DM_Serif_Display, Manrope } from "next/font/google";

export const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
export const dmSerif = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-dm-serif", display: "swap" });
export const fontVariables = `${manrope.variable} ${dmSerif.variable}`;