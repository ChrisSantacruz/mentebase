/**
 * Mente Base — Global Layout System
 * Regla 60/40: one dominant element per viewport (~60% visual attention).
 */

/** Page-level max widths */
export const layout = {
  /** Primary content container — grids, sections */
  content: "70rem", // 1120px
  /** Long-form reading — about, descriptions */
  editorial: "36.25rem", // 580px premium (not 640)
  /** CTA block inner content */
  cta: "32.5rem", // 520px
  /** Command palette */
  command: "35rem", // 560px
  /** PDF preview panel desktop */
  previewPanel: "30rem", // 480px
  /** Biblioteca sidebar */
  sidebar: "15rem", // 240px
} as const;

/** Grid system */
export const grid = {
  desktop: {
    columns: 12,
    gutter: "1.5rem", // 24px
    margin: "5rem", // 80px
    breakpoint: "1280px",
  },
  tablet: {
    columns: 8,
    gutter: "1.25rem", // 20px
    margin: "2.5rem", // 40px
    breakpoint: "768px",
  },
  mobile: {
    columns: 4,
    gutter: "1rem", // 16px
    margin: "1.25rem", // 20px
    breakpoint: "0px",
  },
} as const;

/** Navbar */
export const navbar = {
  height: "4rem", // 64px
  scrollThreshold: 80,
  scrollShadowThreshold: 200,
} as const;

/** Compositional offsets — controlled asymmetry (max 1 per section) */
export const asymmetry = {
  heroThumbnailOffset: "1.5rem", // 24px down
  aboutImageOverlap: "-2.5rem", // -40px
  libraryStackOffset: "-1rem", // -16px
} as const;

/** 60/40 column splits */
export const composition = {
  hero: { text: 5, visual: 7 },
  episode: { media: 7, content: 5 },
  about: { image: 1, text: 1 }, // 50/50 with overlap exception
} as const;

export type LayoutToken = keyof typeof layout;
