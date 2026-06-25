/**
 * Mente Base — Color System
 * Single source of truth: CSS variables in styles/globals.css (:root / .dark).
 * Use semanticColors in components — never hardcode hex values.
 */

/** Semantic tokens → CSS variables */
export const semanticColors = {
  background: "var(--background)",
  foreground: "var(--foreground)",
  canvas: "var(--canvas)",
  surface: "var(--surface)",
  "surface-muted": "var(--surface-muted)",
  "surface-elevated": "var(--surface-elevated)",
  "ink-primary": "var(--ink-primary)",
  "ink-secondary": "var(--ink-secondary)",
  "ink-tertiary": "var(--ink-tertiary)",
  accent: "var(--accent)",
  "accent-soft": "var(--accent-soft)",
  "accent-hover": "var(--accent-hover)",
  success: "var(--success)",
  inverse: "var(--inverse)",
  "inverse-foreground": "var(--inverse-foreground)",
  border: "var(--border)",
  "border-hover": "var(--border-hover)",
  "border-subtle": "var(--border-subtle)",
  ring: "var(--ring)",
  "ring-offset": "var(--ring-offset)",
} as const;

export type SemanticColor = keyof typeof semanticColors;
