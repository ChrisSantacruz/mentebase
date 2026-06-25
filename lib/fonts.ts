/**
 * Mente Base — Font Configuration
 *
 * Fraunces (serif display, warm + editorial) + DM Sans (humanist body).
 * Both are variable fonts: omitting `weight` loads a single file with the full
 * range, which keeps the boot payload small while exposing every weight.
 */

import { Fraunces, DM_Sans } from "next/font/google";

export const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
});

export const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const fontVariables = [fraunces.variable, dmSans.variable].join(" ");

export const fontClassNames = {
  display: "font-display",
  reading: "font-reading",
  sans: "font-sans",
  mono: "font-mono",
} as const;
