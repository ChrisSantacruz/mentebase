import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Mascot } from "@/components/shared/mascot";
import { Button } from "@/components/shared/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center py-section-categories">
      <Container className="text-center">
        <div className="mx-auto mb-8 w-[clamp(8rem,18vw,12rem)]">
          <Mascot pose="saludo" size={220} alt="" />
        </div>
        <p className="text-label font-medium text-ink-secondary">Error 404</p>
        <h1 className="mt-3 font-display text-display-md text-ink-primary">
          Esta página no existe
        </h1>
        <p className="mx-auto mt-4 max-w-md text-body-md text-ink-secondary">
          Quizá la conversación que buscas se movió. Volvamos al inicio.
        </p>
        <div className="mt-10">
          <Button href="/" icon={<span>→</span>}>
            Volver al inicio
          </Button>
        </div>
      </Container>
    </main>
  );
}
