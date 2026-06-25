import {
  buildCatalogVideos,
  CATEGORY_META,
  thumbnailUrl,
  watchUrl,
} from "@/lib/catalog";

/** Compact catalog slice for LLM context — real videos only. */
export function getCatalogForLLM() {
  return buildCatalogVideos().map((v) => ({
    videoId: v.videoId,
    title: v.title,
    category: v.categorySlug ? CATEGORY_META[v.categorySlug].name : "General",
  }));
}

const VALID_IDS = new Set(buildCatalogVideos().map((v) => v.videoId));

export function isValidVideoId(id: string): boolean {
  return VALID_IDS.has(id);
}

export function resolveRecommendations(
  ids: string[],
  reasons: string[],
): Array<{ videoId: string; reason: string }> {
  const videos = buildCatalogVideos();
  const byId = new Map(videos.map((v) => [v.videoId, v]));
  const out: Array<{ videoId: string; reason: string }> = [];

  for (let i = 0; i < ids.length && out.length < 3; i++) {
    const id = ids[i];
    if (id && isValidVideoId(id) && !out.some((r) => r.videoId === id)) {
      out.push({ videoId: id, reason: reasons[i] ?? "Te puede resonar ahora." });
    }
  }

  // Fill from catalog if LLM returned invalid/duplicate ids
  for (const v of videos) {
    if (out.length >= 3) break;
    if (!out.some((r) => r.videoId === v.videoId)) {
      out.push({ videoId: v.videoId, reason: "Una conversación del canal que encaja con tu perfil." });
    }
  }

  return out.slice(0, 3);
}

export function toVideoRecommendations(
  picks: Array<{ videoId: string; reason: string }>,
) {
  const videos = buildCatalogVideos();
  const byId = new Map(videos.map((v) => [v.videoId, v]));
  return picks.map((p) => {
    const v = byId.get(p.videoId)!;
    return {
      videoId: v.videoId,
      title: v.title,
      url: watchUrl(v.videoId),
      thumbnail: thumbnailUrl(v.videoId),
      reason: p.reason,
    };
  });
}
