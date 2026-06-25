import Image from "next/image";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/shared/eyebrow";
import { thumbnailUrl } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import type { Category, CategorySlug } from "@/types";

/** Per-axis lila-family tint for the cover overlay (warmth + differentiation). */
const TINT: Record<CategorySlug, string> = {
  "comportamiento-humano":
    "linear-gradient(160deg, rgba(124,58,237,0.78), rgba(76,29,149,0.88))",
  "habitos-y-decisiones":
    "linear-gradient(160deg, rgba(167,139,250,0.72), rgba(109,40,217,0.9))",
  "salud-mental":
    "linear-gradient(160deg, rgba(236,155,255,0.7), rgba(124,58,237,0.9))",
  "ideas-y-libros":
    "linear-gradient(160deg, rgba(99,102,241,0.72), rgba(30,42,110,0.9))",
  "psicologia-y-sociedad":
    "linear-gradient(160deg, rgba(124,58,237,0.7), rgba(30,16,64,0.9))",
};

/**
 * Temas — colorful cards, one per real axis (BRAND_DNA §9).
 * Each cover is a real thumbnail from a video in that category; counts are computed.
 */
export function Topics({ categories }: { categories: Category[] }) {
  return (
    <Section id="temas" spacing="categories" aria-label="Temas">
      <Container>
        <div className="max-w-editorial">
          <Eyebrow>Lo que más explora el canal</Eyebrow>
          <h2 className="font-display text-display-md text-ink-primary">
            Cinco formas de mirar la mente cotidiana
          </h2>
        </div>

        <ul className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const cover = category.videoIds[0]
              ? thumbnailUrl(category.videoIds[0])
              : null;
            return (
              <li key={category.slug}>
                <a
                  href="#episodios"
                  className={cn(
                    "group flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)]",
                    "border border-border bg-surface shadow-sm",
                    "transition-all duration-[var(--duration-normal)]",
                    "hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg focus-ring",
                  )}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {cover && (
                      <Image
                        src={cover}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-105"
                      />
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-0"
                      style={{ background: TINT[category.slug] }}
                    />
                    <div className="absolute inset-0 flex items-end p-5">
                      <h3 className="font-display text-heading-sm leading-tight text-white drop-shadow-sm">
                        {category.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-body-sm text-ink-secondary">
                      {category.description}
                    </p>
                    <p className="mt-auto flex items-center justify-between pt-5 text-caption text-ink-tertiary">
                      <span className="tabular-nums">
                        {category.count}{" "}
                        {category.count === 1 ? "conversación" : "conversaciones"}
                      </span>
                      <span
                        aria-hidden
                        className="text-accent transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </p>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
