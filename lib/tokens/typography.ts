/**
 * Mente Base — Typography Scale
 * Runtime values: @theme in styles/globals.css (single source of truth).
 * TS exports reference CSS variables and Tailwind utility names only.
 */

/** Maps to --font-* in @theme (includes fallbacks) */
export const fontFamily = {
  display: "var(--font-display)",
  reading: "var(--font-reading)",
  sans: "var(--font-sans)",
  mono: "var(--font-mono)",
} as const;

/** Tailwind text utilities — use these in components */
export const textStyle = {
  pullQuote: "text-pull-quote font-reading",
  displayXl: "text-display-xl font-display",
  displayLg: "text-display-lg font-display",
  displayMd: "text-display-md font-display",
  headingSm: "text-heading-sm font-sans font-medium",
  bodyLg: "text-body-lg font-sans",
  bodyMd: "text-body-md font-sans",
  bodySm: "text-body-sm font-sans",
  label: "text-label font-sans font-medium",
  caption: "text-caption font-sans tabular-nums",
} as const;

export const fontWeight = {
  regular: "400",
  medium: "500",
  semibold: "600",
} as const;

export type TextStyleToken = keyof typeof textStyle;
