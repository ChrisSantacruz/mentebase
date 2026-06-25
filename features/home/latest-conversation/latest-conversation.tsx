import Image from "next/image";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/shared/eyebrow";
import { CATEGORY_META } from "@/lib/catalog";
import { formatDate, formatViews } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Video } from "@/types";

/**
 * Última conversación — the most recent episode as a real artifact.
 * The real thumbnail leads; meta is live (date, duration, views). Links to YouTube.
 */
export function LatestConversation({ video }: { video: Video }) {
  const category = video.categorySlug
    ? CATEGORY_META[video.categorySlug].name
    : null;
  const views = formatViews(video.viewCount);

  return (
    <Section spacing="episode" variant="muted" aria-label="Última conversación">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Real thumbnail — 7 cols */}
          <div className="lg:col-span-7">
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              data-button
              aria-label={`Ver en YouTube: ${video.title}`}
              className={cn(
                "group relative block aspect-video w-full overflow-hidden",
                "radius-asymmetric-card border border-border bg-surface",
                "transition-colors duration-[var(--duration-fast)]",
                "hover:border-border-hover focus-ring",
              )}
            >
              <Image
                src={video.thumbnail}
                alt={`Miniatura de «${video.title}»`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-[var(--duration-normal)] group-hover:scale-[1.02]"
              />
              <span
                aria-hidden
                className={cn(
                  "absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center md:bottom-6 md:right-6",
                  "rounded-full border border-white/30 bg-inverse/70 text-white backdrop-blur-sm",
                  "transition-all duration-[var(--duration-fast)]",
                  "group-hover:scale-[1.05] group-hover:bg-inverse/85",
                )}
              >
                <svg width="16" height="18" viewBox="0 0 14 16" fill="currentColor">
                  <path d="M0 1.2c0-.9 1-1.5 1.8-1L13 6.3c.8.5.8 1.6 0 2.1L1.8 14.8C1 15.3 0 14.7 0 13.8V1.2Z" />
                </svg>
              </span>
            </a>
          </div>

          {/* Content — 5 cols */}
          <div className="lg:col-span-5">
            <Eyebrow>Última conversación</Eyebrow>

            {category && (
              <p className="text-label font-medium text-accent">{category}</p>
            )}

            <h2 className="mt-3 font-display text-display-md text-ink-primary">
              {video.title}
            </h2>

            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-body-sm text-ink-secondary">
              <div className="flex items-center gap-2">
                <dt className="text-ink-tertiary">Publicado</dt>
                <dd className="tabular-nums">{formatDate(video.publishedAt)}</dd>
              </div>
              {video.durationLabel && (
                <div className="flex items-center gap-2">
                  <dt className="text-ink-tertiary">Duración</dt>
                  <dd className="tabular-nums">{video.durationLabel}</dd>
                </div>
              )}
              {views && (
                <div className="flex items-center gap-2">
                  <dt className="sr-only">Reproducciones</dt>
                  <dd className="tabular-nums">{views}</dd>
                </div>
              )}
            </dl>

            <div className="mt-10">
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                data-button
                className={cn(
                  "group inline-flex items-center gap-1.5 text-body-md text-ink-primary",
                  "transition-colors duration-[var(--duration-fast)]",
                  "hover:text-accent focus-ring rounded-sm",
                )}
              >
                Ver en YouTube
                <span
                  aria-hidden
                  className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
