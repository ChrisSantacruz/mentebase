/**
 * Mente Base — Spacing Scale
 * Baseline grid: 4px. Runtime values: CSS variables in styles/globals.css.
 * @see Premiumization Layer — adjacent sections must use different padding.
 */

/** Token names → CSS custom properties (single source of truth: globals.css) */
export const spacingVar = {
  1: "var(--spacing-1)",
  2: "var(--spacing-2)",
  3: "var(--spacing-3)",
  4: "var(--spacing-4)",
  5: "var(--spacing-5)",
  6: "var(--spacing-6)",
  7: "var(--spacing-7)",
  8: "var(--spacing-8)",
  9: "var(--spacing-9)",
  10: "var(--spacing-10)",
  11: "var(--spacing-11)",
  12: "var(--spacing-12)",
  13: "var(--spacing-13)",
} as const;

/**
 * Section vertical padding — each adjacent pair on Home uses distinct values.
 * hero 144 → episode 128 → categories 112 → hub 128 → library 112 → about 176 → cta 144 → footer 64
 */
export const sectionSpacing = {
  hero: "var(--spacing-section-hero)",
  episode: "var(--spacing-section-episode)",
  categories: "var(--spacing-section-categories)",
  contentHub: "var(--spacing-section-hub)",
  libraryPreview: "var(--spacing-section-library)",
  about: "var(--spacing-section-about)",
  personality: "var(--spacing-section-personality)",
  cta: "var(--spacing-section-cta)",
  footer: "var(--spacing-section-footer)",
} as const;

export type SpacingToken = keyof typeof spacingVar;
export type SectionSpacingKey = keyof typeof sectionSpacing;
