import type { Category, CategorySlug, Channel, Video } from "@/types";

/**
 * CANONICAL CATALOG — single source of truth (offline backbone).
 *
 * Every entry is real, verified against the @mentebaselive channel and BRAND_DNA.
 * lib/youtube.ts enriches these with live stats (duration, views) when the API is
 * reachable; if it is not, the site still renders 100% real content from here.
 *
 * Rule: nothing in this file may be invented. If it is not on the real channel,
 * it does not exist.
 */

export const CHANNEL_ID = "UCw6b45TS_D1mp_xRTHTQ0Yg";
export const CHANNEL_HANDLE = "@mentebaselive";
export const CHANNEL_URL = "https://www.youtube.com/@MenteBaseLive";

/** Real avatar (YouTube Data API v3). */
const CHANNEL_AVATAR =
  "https://yt3.ggpht.com/LCD8-0BA3w7F7ASB8ra4yr48-dp0ECIIt1JZ13yQ2NbKrRDdUYyqy2p6RlOZ6LVh-XpU27E5Fg=s800-c-k-c0x00ffffff-no-rj";

/** Official channel description (textual, real). */
export const CHANNEL_DESCRIPTION =
  "Bienvenidos a MenteBase; este es un espacio de diálogo donde resolvemos las dudas psicológicas del día a día. Nuestro enfoque para ti es simple: dos voces analizando la vida cotidiana para encontrar soluciones a esos enigmas de la mente que todos enfrentamos. No buscamos señalar, sino comprender qué ocurre dentro y alrededor de nosotros para aprender a detectar lo que no es sano y fortalecer lo que sí lo es.";

/** Fallback channel facts (BRAND_DNA, 2026-06-24). Overridden by live API when available. */
export const FALLBACK_CHANNEL: Channel = {
  title: "MenteBase",
  description: CHANNEL_DESCRIPTION,
  handle: CHANNEL_HANDLE,
  url: CHANNEL_URL,
  avatar: CHANNEL_AVATAR,
  subscriberCount: 61,
  viewCount: 3643,
  videoCount: 17,
};

/** Category axes derived from real content (BRAND_DNA §9). */
export const CATEGORY_META: Record<
  CategorySlug,
  { name: string; description: string }
> = {
  "comportamiento-humano": {
    name: "Comportamiento humano",
    description: "Perfiles psicológicos de conductas cotidianas",
  },
  "habitos-y-decisiones": {
    name: "Hábitos y decisiones",
    description: "Lo que repetimos y cómo empezar a soltarlo",
  },
  "salud-mental": {
    name: "Salud mental y emociones",
    description: "Bienestar sin estigma ni alarmismo",
  },
  "ideas-y-libros": {
    name: "Ideas y libros",
    description: "Grandes ideas llevadas a lo cotidiano",
  },
  "psicologia-y-sociedad": {
    name: "Psicología y sociedad",
    description: "La mente en la actualidad",
  },
};

/** Stable display order for the 5 axes. */
export const CATEGORY_ORDER: CategorySlug[] = [
  "comportamiento-humano",
  "habitos-y-decisiones",
  "salud-mental",
  "ideas-y-libros",
  "psicologia-y-sociedad",
];

interface CatalogEntry {
  videoId: string;
  title: string;
  publishedAt: string;
  categorySlug: CategorySlug;
}

/** The 17 real conversations, newest first. Titles normalized from the channel. */
const ENTRIES: CatalogEntry[] = [
  {
    videoId: "bOVNmMWYEyo",
    title:
      "¿Cansado de buscar aprobación de los demás? El secreto de la libertad",
    publishedAt: "2026-06-17",
    categorySlug: "habitos-y-decisiones",
  },
  {
    videoId: "vi4WCm9Q1XU",
    title: "Psicología del jugador del Mundial de fútbol hoy",
    publishedAt: "2026-06-16",
    categorySlug: "psicologia-y-sociedad",
  },
  {
    videoId: "nWRHGzyMJMc",
    title: "La psicología de las personas que no ven fútbol",
    publishedAt: "2026-06-13",
    categorySlug: "comportamiento-humano",
  },
  {
    videoId: "6df8KAS_h9s",
    title: "La psicología de las personas que olvidan nombres fácilmente",
    publishedAt: "2026-06-11",
    categorySlug: "comportamiento-humano",
  },
  {
    videoId: "DTYYhhStI-0",
    title: "La psicología de las personas que nunca se tatúan · 10 razones",
    publishedAt: "2026-06-08",
    categorySlug: "comportamiento-humano",
  },
  {
    videoId: "kAl_L6dwHFs",
    title:
      "La psicología de las suscripciones: el hábito que te salva o te destruye",
    publishedAt: "2026-06-04",
    categorySlug: "habitos-y-decisiones",
  },
  {
    videoId: "N00DEn3pkgQ",
    title: "¿Por qué abandonas todo lo que empiezas?",
    publishedAt: "2026-06-02",
    categorySlug: "habitos-y-decisiones",
  },
  {
    videoId: "2jmnssz8x3Q",
    title: "1.200 millones de mentes en peligro: lo que The Lancet reveló",
    publishedAt: "2026-05-30",
    categorySlug: "salud-mental",
  },
  {
    videoId: "EjP8j00aY1w",
    title: "La trampa mental que controla tu vida · Pensar rápido, pensar despacio",
    publishedAt: "2026-05-29",
    categorySlug: "ideas-y-libros",
  },
  {
    videoId: "JfDCfhp5YHw",
    title: "El secreto psicológico de las personas que resuelven todo",
    publishedAt: "2026-05-27",
    categorySlug: "comportamiento-humano",
  },
  {
    videoId: "PHRnBvOCgFk",
    title: "¿Está mal si no has logrado tus metas a los 30?",
    publishedAt: "2026-05-25",
    categorySlug: "habitos-y-decisiones",
  },
  {
    videoId: "-05SlSsVqjI",
    title: "Psicología de los cumpleaños: 10 razones por las que dejé de celebrar",
    publishedAt: "2026-05-21",
    categorySlug: "salud-mental",
  },
  {
    videoId: "_PTJNbcAC7U",
    title: "¿Por qué piensas diferente? Inteligencia traumática",
    publishedAt: "2026-05-18",
    categorySlug: "salud-mental",
  },
  {
    videoId: "MzYF6XNKoMA",
    title: 'La psicología detrás de "Quién se ha llevado mi queso"',
    publishedAt: "2026-05-17",
    categorySlug: "ideas-y-libros",
  },
  {
    videoId: "wcddWcjLR4w",
    title: "La psicología de los nacidos en 1976 - 1985 (Xennials)",
    publishedAt: "2026-05-16",
    categorySlug: "comportamiento-humano",
  },
  {
    videoId: "7QJWVyUtP8I",
    title: "¿Por qué no celebran su cumpleaños? Te lo contamos",
    publishedAt: "2026-05-11",
    categorySlug: "salud-mental",
  },
  {
    videoId: "guLU9V5IpPg",
    title: "¿Está mal preferir la soledad? Analizamos el estigma social",
    publishedAt: "2026-05-08",
    categorySlug: "salud-mental",
  },
];

export function watchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

/** Public thumbnail URL — no API key required. */
export function thumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
}

/** Build the canonical Video[] (newest first), without live enrichment. */
export function buildCatalogVideos(): Video[] {
  return ENTRIES.map((e) => ({
    videoId: e.videoId,
    title: e.title,
    publishedAt: e.publishedAt,
    categorySlug: e.categorySlug,
    url: watchUrl(e.videoId),
    thumbnail: thumbnailUrl(e.videoId),
  }));
}

/** Derive the 5 categories with real, computed counts from a video list. */
export function buildCategories(videos: Video[]): Category[] {
  return CATEGORY_ORDER.map((slug) => {
    const videoIds = videos
      .filter((v) => v.categorySlug === slug)
      .map((v) => v.videoId);
    return {
      slug,
      name: CATEGORY_META[slug].name,
      description: CATEGORY_META[slug].description,
      videoIds,
      count: videoIds.length,
    };
  });
}

/** Question-hook titles — the channel's signature voice (BRAND_DNA §2). */
export function isQuestionTitle(title: string): boolean {
  return title.includes("¿") || /\?\s*$/.test(title.trim());
}
