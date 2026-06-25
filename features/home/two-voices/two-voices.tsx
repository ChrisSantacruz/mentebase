import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Mascot } from "@/components/shared/mascot";
import { cn } from "@/lib/utils";

/**
 * Dos voces, una conversación — the channel's true differentiator (BRAND_DNA §8).
 * Copy is the official description, split to enact the dialogue format. No invented claims.
 */

/** Two real fragments of the official description, staged as a dialogue. */
const exchange = [
  {
    side: "left" as const,
    text: "Analizamos la vida cotidiana para encontrar soluciones a esos enigmas de la mente que todos enfrentamos.",
  },
  {
    side: "right" as const,
    text: "No buscamos señalar, sino comprender qué ocurre dentro y alrededor de nosotros.",
  },
];

export function TwoVoices() {
  return (
    <Section id="dos-voces" spacing="about" aria-label="Dos voces, una conversación">
      <Container>
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Mascot — 5 cols */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-[clamp(13rem,26vw,20rem)] lg:mx-0">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[110%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in srgb, var(--accent) 12%, transparent) 0%, transparent 70%)",
                }}
              />
              <Mascot pose="saludo" size={360} alt="" />
            </div>
          </div>

          {/* Copy — 7 cols */}
          <div className="lg:col-span-7">
            <Eyebrow>Dos voces, una conversación</Eyebrow>

            <blockquote className="font-reading text-pull-quote italic text-ink-primary">
              No buscamos señalar, sino comprender.
            </blockquote>

            {/* The dialogue — two real fragments, staged */}
            <ul className="mt-8 flex flex-col gap-3">
              {exchange.map((line) => (
                <li
                  key={line.text}
                  className={cn(
                    "flex",
                    line.side === "right" ? "justify-end" : "justify-start",
                  )}
                >
                  <p
                    className={cn(
                      "max-w-[42ch] rounded-lg border border-border bg-surface px-5 py-4 text-body-md text-ink-secondary",
                      line.side === "right"
                        ? "rounded-br-sm border-accent/30"
                        : "rounded-bl-sm",
                    )}
                  >
                    {line.text}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-8 max-w-editorial text-body-md text-ink-secondary">
              MenteBase es un espacio de diálogo: dos voces que conversan sobre
              psicología cotidiana para aprender a detectar lo que no es sano y
              fortalecer lo que sí lo es.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
