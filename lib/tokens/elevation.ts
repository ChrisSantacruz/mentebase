/**
 * Mente Base — Elevation / Shadow System
 * Single source of truth: --elevation-* in styles/globals.css (theme-aware).
 */

export const shadowVar = {
  none: "none",
  sm: "var(--elevation-sm)",
  md: "var(--elevation-md)",
  lg: "var(--elevation-lg)",
  document: "var(--elevation-document)",
  accentGlow: "var(--elevation-accent-glow)",
} as const;

/** Tailwind shadow utilities */
export const shadowClass = {
  none: "shadow-none",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  document: "shadow-document",
  accentGlow: "shadow-accent-glow",
} as const;

export type ShadowToken = keyof typeof shadowVar;
