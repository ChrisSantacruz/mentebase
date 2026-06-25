/**
 * Mente Base — Radius System
 * Primary CTAs use radius-md (12px), not pill — editorial, not SaaS.
 */

export const radius = {
  /** Inputs, chips — 6px */
  sm: "0.375rem",
  /** Cards, thumbnails, primary buttons — 12px */
  md: "0.75rem",
  /** Modals, panels — 16px */
  lg: "1rem",
  /** Avatares, filter pills when needed — use sparingly */
  full: "9999px",
} as const;

/**
 * Asymmetric card radius — signature detail for hero thumbnail
 * top-left/top-right: 12px, bottom: 8px
 */
export const radiusAsymmetric = {
  card: "0.75rem 0.75rem 0.5rem 0.5rem",
  /** About image — top-left emphasis */
  editorial: "1rem 0.5rem 0.5rem 0.5rem",
} as const;

export type RadiusToken = keyof typeof radius;
