import { Container } from "@/components/layout/container";
import { formatNumber } from "@/lib/format";
import type { Channel } from "@/types";

/**
 * StatsBar — real, verifiable channel facts on a deep-lila band.
 * Replaces the old fake "10+ / 100% / ∞" bar with live numbers.
 */
export function StatsBar({ channel }: { channel: Channel }) {
  const stats: Array<{ value: string; label: string }> = [
    { value: String(channel.videoCount), label: "Conversaciones" },
    { value: formatNumber(channel.viewCount), label: "Reproducciones" },
    { value: formatNumber(channel.subscriberCount), label: "Suscriptores" },
    { value: "Diálogo", label: "Formato" },
  ];

  return (
    <section
      aria-label="El canal en cifras"
      className="relative overflow-hidden bg-inverse py-section-footer text-inverse-foreground"
    >
      <div
        aria-hidden
        className="blob-lila -left-20 top-1/2 h-72 w-72 -translate-y-1/2 opacity-25"
        style={{ background: "var(--accent)" }}
      />
      <Container className="relative">
        <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-display-md leading-none tabular-nums">
                {stat.value}
              </dd>
              <p
                aria-hidden
                className="mt-2 text-caption uppercase tracking-[0.08em] opacity-60"
              >
                {stat.label}
              </p>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
