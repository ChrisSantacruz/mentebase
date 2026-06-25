import Image from "next/image";
import type { Video } from "@/types";
import { CATEGORY_META } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Episode card — the real thumbnail is the identity (BRAND_DNA §10).
 * Links out to YouTube; meta uses real duration/date.
 */
export function EpisodeCard({
  video,
  priority = false,
}: {
  video: Video;
  priority?: boolean;
}) {
  const category = video.categorySlug
    ? CATEGORY_META[video.categorySlug].name
    : null;

  return (
    <a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      data-button
      aria-label={`Ver en YouTube: ${video.title}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden",
        "radius-asymmetric-card border border-border bg-surface",
        "transition-colors duration-[var(--duration-fast)]",
        "hover:border-border-hover focus-ring",
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-surface-muted">
        <Image
          src={video.thumbnail}
          alt={`Miniatura de «${video.title}»`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-[var(--duration-normal)] group-hover:scale-[1.03]"
        />
        {video.durationLabel && (
          <span className="absolute bottom-2 right-2 rounded bg-inverse/85 px-1.5 py-0.5 text-caption font-medium text-inverse-foreground tabular-nums">
            {video.durationLabel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="text-caption font-medium text-ink-tertiary">
          {category ?? "Nueva conversación"}
        </span>
        <h3 className="mt-2 font-display text-heading-sm leading-tight text-ink-primary transition-colors duration-[var(--duration-fast)] group-hover:text-accent">
          {video.title}
        </h3>
        <p className="mt-auto pt-4 text-caption text-ink-tertiary tabular-nums">
          {formatDate(video.publishedAt)}
        </p>
      </div>
    </a>
  );
}
