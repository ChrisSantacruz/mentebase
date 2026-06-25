/**
 * Mente Base — Content domain types
 *
 * Single source of truth: the real @mentebaselive channel (YouTube Data API v3),
 * with lib/catalog.ts as the canonical offline backbone. No invented entities.
 */

export type CategorySlug =
  | "comportamiento-humano"
  | "habitos-y-decisiones"
  | "salud-mental"
  | "ideas-y-libros"
  | "psicologia-y-sociedad";

/** A real conversation (video) from the channel. Stats are enriched live via the API. */
export interface Video {
  /** YouTube video id — stable key */
  videoId: string;
  /** Editorial title (real, normalized from the channel) */
  title: string;
  /** ISO publish date */
  publishedAt: string;
  /** Real category (BRAND_DNA §9). Undefined for uploads not yet curated in the catalog. */
  categorySlug?: CategorySlug;
  /** Watch URL */
  url: string;
  /** Real maxres thumbnail */
  thumbnail: string;
  /** Enriched by API — seconds */
  durationSeconds?: number;
  /** Enriched by API — "17:09" */
  durationLabel?: string;
  /** Enriched by API */
  viewCount?: number;
  /** Enriched by API */
  likeCount?: number;
}

/** A real thematic axis derived from the catalog. Counts are computed, never invented. */
export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  /** Real videos mapped to this axis */
  videoIds: string[];
  /** Derived count */
  count: number;
}

/** Channel-level facts. Numbers come from the API; safe fallbacks from the catalog. */
export interface Channel {
  title: string;
  description: string;
  handle: string;
  url: string;
  avatar: string;
  subscriberCount: number;
  viewCount: number;
  videoCount: number;
}
