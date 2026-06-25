/**
 * Mente Base — Motion Foundations
 * "La interfaz respira, no baila."
 * Max 2 simultaneous animations per viewport. No infinite loops.
 */

/** Duration tokens (ms) */
export const duration = {
  instant: 0.1,
  fast: 0.2,
  normal: 0.35,
  slow: 0.5,
  /** Theme transition — Modo lectura */
  theme: 0.4,
  /** Meta/stats delayed entrance — hero silence */
  heroMetaDelay: 0.4,
  /** CTA button delayed entrance */
  ctaDelay: 0.2,
} as const;

/** CSS easing curves */
export const easing = {
  out: "cubic-bezier(0.25, 0.1, 0.25, 1)",
  editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
  /** Standard ease-out for micro-interactions */
  standard: "ease-out",
} as const;

/** Framer Motion transition presets */
export const transition = {
  instant: {
    duration: duration.instant,
    ease: easing.standard,
  },
  fast: {
    duration: duration.fast,
    ease: easing.out,
  },
  normal: {
    duration: duration.normal,
    ease: easing.editorial,
  },
  slow: {
    duration: duration.slow,
    ease: easing.editorial,
  },
  theme: {
    duration: duration.theme,
    ease: easing.editorial,
  },
} as const;

/** Spring presets — panel heavier than default (premium feel) */
export const spring = {
  /** Preview panel, mobile drawer */
  panel: {
    type: "spring" as const,
    stiffness: 260,
    damping: 32,
  },
  /** Default interactive spring */
  subtle: {
    type: "spring" as const,
    stiffness: 300,
    damping: 30,
  },
  /** Bookmark pulse, emphasis feedback */
  emphasis: {
    type: "spring" as const,
    stiffness: 400,
    damping: 25,
  },
} as const;

export const stagger = {
  /** Between grid children — max 5 items */
  default: 0.05,
  /** Hero H1 lines */
  editorial: 0.05,
  /** Faster filter crossfade */
  filter: 0.03,
} as const;

/**
 * Motion tiers — choose one per context
 *
 * SUBTLE:    translateY(8px)  — hero visual, micro reveals
 * EDITORIAL: translateY(12px) — section scroll reveal, H1 lines
 * EMPHASIS:  translateY(16px) — rare; pair with activeScale on press
 */
export const motionTier = {
  subtle: {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
    transition: transition.normal,
  },
  editorial: {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0 },
    transition: transition.normal,
  },
  emphasis: {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
    transition: transition.slow,
  },
} as const;

/** Active press — buttons */
export const activeScale = 0.98;

/** Hover lifts — use sparingly; Content Hub uses border-only */
export const hoverLift = {
  none: 0,
  subtle: 2,
} as const;

/** 3D PDF tilt — desktop only, max degrees */
export const pdfTiltMax = 3;

/** Simultaneous animation budget per viewport */
export const motionBudget = 2;

export type MotionTier = keyof typeof motionTier;
export type SpringPreset = keyof typeof spring;
