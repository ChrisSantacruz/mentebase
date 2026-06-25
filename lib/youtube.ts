import "server-only";
import { cache } from "react";
import type { Category, Channel, Video } from "@/types";
import {
  CHANNEL_ID,
  FALLBACK_CHANNEL,
  buildCatalogVideos,
  buildCategories,
  watchUrl,
  thumbnailUrl,
} from "./catalog";

/**
 * YouTube Data API v3 integration for @mentebaselive.
 *
 * Strategy: the canonical catalog (lib/catalog.ts) is the curated, categorized
 * backbone (editorial, per BRAND_DNA). The API (a) auto-discovers newer real
 * uploads not yet in the catalog and merges them in (newest-first, without a
 * category until curated — categories are never invented), and (b) ENRICHES every
 * video with live facts (duration, views, likes) plus channel stats. If the key
 * is missing or any request fails, we fall back to the catalog so the site always
 * renders real content.
 *
 * Caching: ISR via fetch `next.revalidate` (1h) + React `cache` for per-render dedup.
 */

const API = "https://www.googleapis.com/youtube/v3";
const REVALIDATE_SECONDS = 60 * 60; // 1h

const apiKey = process.env.YOUTUBE_API_KEY;
const channelId = process.env.YOUTUBE_CHANNEL_ID ?? CHANNEL_ID;

export interface HomeData {
  channel: Channel;
  videos: Video[];
  categories: Category[];
}

/** ISO 8601 duration (e.g. "PT17M9S") → seconds. */
function parseDuration(iso: string): number {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  const [, h, min, s] = m;
  return Number(h ?? 0) * 3600 + Number(min ?? 0) * 60 + Number(s ?? 0);
}

/** Seconds → "h:mm:ss" or "m:ss". */
function formatDuration(total: number): string {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) {
      console.error(`[youtube] ${res.status} ${res.statusText}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error("[youtube] request failed:", err);
    return null;
  }
}

interface YtChannelResponse {
  items?: Array<{
    snippet?: {
      title?: string;
      description?: string;
      thumbnails?: { high?: { url?: string }; medium?: { url?: string } };
    };
    statistics?: {
      viewCount?: string;
      subscriberCount?: string;
      videoCount?: string;
    };
  }>;
}

interface YtVideosResponse {
  items?: Array<{
    id: string;
    contentDetails?: { duration?: string };
    statistics?: { viewCount?: string; likeCount?: string };
  }>;
}

interface YtPlaylistResponse {
  items?: Array<{
    snippet?: {
      title?: string;
      publishedAt?: string;
      resourceId?: { videoId?: string };
    };
  }>;
}

async function fetchChannel(): Promise<Channel> {
  if (!apiKey) return FALLBACK_CHANNEL;

  const data = await fetchJson<YtChannelResponse>(
    `${API}/channels?part=snippet,statistics&id=${channelId}&key=${apiKey}`,
  );
  const item = data?.items?.[0];
  if (!item) return FALLBACK_CHANNEL;

  const stats = item.statistics ?? {};
  const snippet = item.snippet ?? {};
  return {
    ...FALLBACK_CHANNEL,
    title: snippet.title ?? FALLBACK_CHANNEL.title,
    description: snippet.description ?? FALLBACK_CHANNEL.description,
    avatar:
      snippet.thumbnails?.high?.url ??
      snippet.thumbnails?.medium?.url ??
      FALLBACK_CHANNEL.avatar,
    subscriberCount: Number(stats.subscriberCount ?? FALLBACK_CHANNEL.subscriberCount),
    viewCount: Number(stats.viewCount ?? FALLBACK_CHANNEL.viewCount),
    videoCount: Number(stats.videoCount ?? FALLBACK_CHANNEL.videoCount),
  };
}

/** Channel uploads playlist id (UC… → UU…). */
function uploadsPlaylistId(cid: string): string {
  return cid.startsWith("UC") ? `UU${cid.slice(2)}` : cid;
}

/**
 * Auto-discover the channel's most recent uploads (newest first).
 * Returns bare facts; category is resolved later from the catalog (never invented).
 */
async function fetchUploads(): Promise<Video[]> {
  if (!apiKey) return [];

  const data = await fetchJson<YtPlaylistResponse>(
    `${API}/playlistItems?part=snippet&playlistId=${uploadsPlaylistId(channelId)}&maxResults=8&key=${apiKey}`,
  );
  if (!data?.items) return [];

  return data.items.flatMap((it) => {
    const s = it.snippet;
    const videoId = s?.resourceId?.videoId;
    const title = s?.title?.trim();
    // Skip private/deleted placeholders that lack a usable title or id.
    if (!videoId || !title || title === "Private video" || title === "Deleted video") {
      return [];
    }
    return [
      {
        videoId,
        title,
        publishedAt: (s?.publishedAt ?? "").slice(0, 10),
        url: watchUrl(videoId),
        thumbnail: thumbnailUrl(videoId),
      } satisfies Video,
    ];
  });
}

/** Add live per-video stats (duration, views, likes) to a list. */
async function enrichStats(videos: Video[]): Promise<Video[]> {
  if (!apiKey || videos.length === 0) return videos;

  const ids = videos.map((v) => v.videoId).join(",");
  const data = await fetchJson<YtVideosResponse>(
    `${API}/videos?part=contentDetails,statistics&id=${ids}&key=${apiKey}`,
  );
  if (!data?.items) return videos;

  const byId = new Map(data.items.map((i) => [i.id, i]));
  return videos.map((v) => {
    const live = byId.get(v.videoId);
    if (!live) return v;
    const seconds = live.contentDetails?.duration
      ? parseDuration(live.contentDetails.duration)
      : undefined;
    return {
      ...v,
      durationSeconds: seconds,
      durationLabel: seconds ? formatDuration(seconds) : undefined,
      viewCount: live.statistics?.viewCount
        ? Number(live.statistics.viewCount)
        : undefined,
      likeCount: live.statistics?.likeCount
        ? Number(live.statistics.likeCount)
        : undefined,
    };
  });
}

/**
 * The full video list. The curated catalog is the categorized backbone; any
 * newer real upload not yet in the catalog is merged in automatically (without
 * a category until it is curated). Sorted newest-first, then stats-enriched.
 */
async function buildVideoList(): Promise<Video[]> {
  const base = buildCatalogVideos();
  const uploads = await fetchUploads();

  const known = new Set(base.map((v) => v.videoId));
  const extras = uploads.filter((u) => !known.has(u.videoId));

  const merged = [...extras, ...base].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  return enrichStats(merged);
}

/**
 * Home data, deduped per render. Channel + videos are fetched in parallel;
 * categories are derived (real counts) from the resulting video list.
 */
export const getHomeData = cache(async (): Promise<HomeData> => {
  const [channel, videos] = await Promise.all([fetchChannel(), buildVideoList()]);
  return { channel, videos, categories: buildCategories(videos) };
});
