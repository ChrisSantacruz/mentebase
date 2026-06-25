/**
 * Mente Base — Z-Index Strategy
 * CSS: --z-* in @theme. Use these keys in components.
 */

export const zIndex = {
  base: 0,
  raised: 10,
  sticky: 100,
  overlay: 200,
  modal: 300,
  toast: 400,
  /** Skip link — above toast, documented exception */
  skipLink: 500,
} as const;

export const zIndexClass = {
  raised: "z-[var(--z-raised)]",
  sticky: "z-[var(--z-sticky)]",
  overlay: "z-[var(--z-overlay)]",
  modal: "z-[var(--z-modal)]",
  toast: "z-[var(--z-toast)]",
  skipLink: "z-[var(--z-skip-link)]",
} as const;

export type ZIndexToken = keyof typeof zIndex;
