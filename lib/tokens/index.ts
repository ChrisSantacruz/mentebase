/**
 * Mente Base Design Tokens
 *
 * SOURCE OF TRUTH: styles/globals.css
 * TypeScript exports names, CSS var references, and Tailwind utility maps only.
 * Do not duplicate literal values (hex, rem, shadows) in this folder.
 */

export { spacingVar, sectionSpacing } from "./spacing";
export type { SpacingToken, SectionSpacingKey } from "./spacing";

export { fontFamily, textStyle, fontWeight } from "./typography";
export type { TextStyleToken } from "./typography";

export { semanticColors } from "./colors";
export type { SemanticColor } from "./colors";

export { radius, radiusAsymmetric } from "./radius";
export type { RadiusToken } from "./radius";

export { borderWidth, borderColor } from "./borders";
export type { BorderWidthToken } from "./borders";

export { shadowVar, shadowClass } from "./elevation";
export type { ShadowToken } from "./elevation";

export { zIndex } from "./z-index";
export type { ZIndexToken } from "./z-index";
