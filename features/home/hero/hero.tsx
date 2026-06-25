import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Mascot } from "@/components/shared/mascot";
import { Button } from "@/components/shared/button";
import { SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Video } from "@/types";

/** Emotional hooks (brand voice, not invented episodes/stats).
 *  Anchored to the mascot's outer edges so they never sit over the figure. */
const BUBBLES = [
  { text: "¿Por qué siento esto?", className: "top-2 -left-14 sm:-left-24" },
  { text: "Comprender, no juzgar", className: "top-10 -right-12 sm:-right-20" },
  { text: "Patrones invisibles", className: "bottom-2 -left-16 sm:-left-28" },
];

/**
 * Hero — thesis of the brand: dos voces, psicología cotidiana, la mascota.
 * Generous vertical rhythm; mascot held in its own column with breathing room.
 * Server Component; entrance motion via CSS one-shot animations (LCP-friendly).
 */
export function Hero({ latest }: { latest: Video }) {
  return (
    <Section
      spacing="hero"
      aria-label="Introducción"
      className="relative overflow-hidden"
    >
      {/* Ambient lila atmosphere — kept clear of the navbar zone */}
      <div
        aria-hidden
        className="blob-lila animate-drift-blob right-[-10%] top-[18%] h-[30rem] w-[30rem] opacity-25"
        style={{ background: "var(--accent)" }}
      />
      <div
        aria-hidden
        className="blob-lila animate-drift-blob -bottom-32 -left-24 h-[26rem] w-[26rem] opacity-20"
        style={{ background: "color-mix(in srgb, var(--accent) 60%, #ec9bff)" }}
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-y-16 lg:grid-cols-12 lg:gap-x-8">
          {/* Text — 7 cols */}
          <div className="min-w-0 lg:col-span-7 lg:pr-4">
            <div className="animate-reveal-subtle">
              <Eyebrow>{SITE.tagline}</Eyebrow>
            </div>

            <h1 className="font-display text-display-xl text-ink-primary">
              <span
                className="block animate-reveal-editorial"
                style={{ animationDelay: "80ms" }}
              >
                Dos voces para entender
              </span>
              <span
                className="block animate-reveal-editorial"
                style={{ animationDelay: "160ms" }}
              >
                <span className="text-ink-tertiary">lo que </span>
                <span className="italic text-accent">sientes</span>
              </span>
            </h1>

            <p
              className="mt-8 max-w-editorial text-body-lg text-ink-secondary animate-reveal-subtle"
              style={{ animationDelay: "260ms" }}
            >
              Un espacio de diálogo sobre psicología cotidiana. Analizamos la
              vida de todos los días para comprender —no señalar— lo que ocurre
              dentro y alrededor de ti.
            </p>

            <div
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center animate-reveal-subtle"
              style={{ animationDelay: "320ms" }}
            >
              <Button href={latest.url} external icon={<span>↗</span>}>
                Ver la última conversación
              </Button>
              <Button href="#temas" variant="secondary" icon={<span>→</span>}>
                Explorar los temas
              </Button>
            </div>
          </div>

          {/* Mascot — 5 cols, balanced in its own space, fully visible */}
          <div
            className="relative flex min-w-0 justify-center lg:col-span-5 animate-reveal-subtle"
            style={{ animationDelay: "240ms" }}
          >
            <div className="relative w-[clamp(12rem,17vw,16rem)]">
              {/* Soft halo behind mascot */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in srgb, var(--accent) 24%, transparent) 0%, transparent 66%)",
                }}
              />
              <div className="relative animate-float-soft">
                <Mascot pose="meditando" size={440} priority />
              </div>

              {/* Floating bubbles */}
              {BUBBLES.map((bubble, i) => (
                <span
                  key={bubble.text}
                  aria-hidden
                  className={cn(
                    "absolute z-10 rounded-full border border-border bg-surface/90 px-4 py-2",
                    "text-body-sm text-ink-secondary shadow-md backdrop-blur-sm",
                    "animate-bubble-in",
                    bubble.className,
                  )}
                  style={{ animationDelay: `${600 + i * 280}ms` }}
                >
                  <span
                    className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
                    style={{ background: "var(--accent)" }}
                  />
                  {bubble.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
