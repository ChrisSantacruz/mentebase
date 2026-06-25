/**
 * Mente Base — Accessibility Foundations
 * Focus: outline-native pattern (Linear). Single implementation — no Tailwind ring dual stack.
 */

/** Apply to all interactive elements */
export const focusRing = {
  width: "2px",
  color: "var(--ring)",
  offset: "2px",
  className: "focus-ring",
} as const;

/** Documented contrast pairs — ink-tertiary is decorative only, not for body copy */
export const contrastPairs = {
  light: {
    body: { foreground: "#5A5A5E", background: "#F7F6F3" },
    heading: { foreground: "#1C1C1E", background: "#F7F6F3" },
    bodyOnSurface: { foreground: "#5A5A5E", background: "#FFFFFF" },
    accentOnCanvas: { foreground: "#5748C6", background: "#F7F6F3" },
    caption: { foreground: "#75757A", background: "#F7F6F3" },
  },
  dark: {
    body: { foreground: "#A1A1A6", background: "#141416" },
    heading: { foreground: "#F5F5F7", background: "#141416" },
    bodyOnSurface: { foreground: "#A1A1A6", background: "#1C1C1F" },
    accentOnCanvas: { foreground: "#8B7FE8", background: "#141416" },
    caption: { foreground: "#8E8E93", background: "#141416" },
  },
} as const;

export const reducedMotion = {
  query: "(prefers-reduced-motion: reduce)",
  allowedProperties: ["opacity", "color", "background-color", "border-color"],
} as const;

export const keyboard = {
  skipLink: {
    id: "main-content",
    label: "Saltar al contenido",
  },
  commandPalette: {
    key: "k",
    modifier: "meta",
  },
  focusTrap: ["dialog", "sheet", "command"],
} as const;

export const touchTarget = {
  min: "2.75rem",
} as const;

export const imageDarkMode = {
  default: 0.88,
  hover: 1,
} as const;

export const themeLabels = {
  light: "Modo día",
  dark: "Modo lectura",
} as const;

export type ContrastPairTheme = keyof typeof contrastPairs;
