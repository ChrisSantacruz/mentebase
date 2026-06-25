import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/shared/eyebrow";
import { EpisodeCard } from "./episode-card";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Video } from "@/types";

/**
 * Todos los episodios — the full real catalog with real thumbnails.
 * The catalog is the product; no curation theater, no invented items.
 */
export function Episodes({ videos }: { videos: Video[] }) {
  return (
    <Section
      id="episodios"
      spacing="contentHub"
      variant="muted"
      aria-label="Todos los episodios"
    >
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-editorial">
            <Eyebrow>El archivo completo</Eyebrow>
            <h2 className="font-display text-display-md text-ink-primary">
              Las {videos.length} conversaciones
            </h2>
          </div>
          <a
            href={SITE.youtube}
            target="_blank"
            rel="noopener noreferrer"
            data-button
            className={cn(
              "group inline-flex items-center gap-1.5 text-body-md text-ink-secondary",
              "transition-colors duration-[var(--duration-fast)]",
              "hover:text-ink-primary focus-ring rounded-sm",
            )}
          >
            Ver el canal en YouTube
            <span
              aria-hidden
              className="transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
            >
              ↗
            </span>
          </a>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, i) => (
            <li key={video.videoId}>
              <EpisodeCard video={video} priority={i < 3} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
