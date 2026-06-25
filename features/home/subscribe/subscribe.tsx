import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Mascot } from "@/components/shared/mascot";
import { Button } from "@/components/shared/button";
import { SITE } from "@/lib/constants";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Channel } from "@/types";

/** Suscripción compacta — antes del footer, sin dominar la página. */
export function Subscribe({ channel }: { channel: Channel }) {
  return (
    <Section
      spacing="cta"
      variant="inverse"
      aria-label="Suscríbete"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="blob-lila -right-20 -top-16 h-64 w-64 opacity-35"
        style={{ background: "var(--accent)" }}
      />

      <Container size="cta" className="relative text-center">
        <div className="mx-auto mb-5 w-20">
          <Mascot pose="saludo" size={120} alt="" />
        </div>

        <h2 className="font-display text-display-md text-inverse-foreground">
          Sé parte de la conversación
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-body-sm text-inverse-foreground opacity-70">
          Únete a las{" "}
          <span className="tabular-nums">
            {formatNumber(channel.subscriberCount)}
          </span>{" "}
          personas que ya conversan con MenteBase.
        </p>

        <div className="mt-6">
          <Button
            href={SITE.youtube}
            external
            variant="inverse"
            size="md"
            icon={<span>↗</span>}
          >
            Suscribirme en YouTube
          </Button>
        </div>
      </Container>
    </Section>
  );
}
