/**
 * Mente Base — Border System
 * Opacity values live in globals.css per theme (--border, --border-hover, --border-subtle).
 */

export const borderWidth = {
  default: "1px",
  emphasis: "2px",
  accent: "3px",
} as const;

export const borderColor = {
  default: "var(--border)",
  hover: "var(--border-hover)",
  subtle: "var(--border-subtle)",
  accent: "var(--accent)",
} as const;

export type BorderWidthToken = keyof typeof borderWidth;
