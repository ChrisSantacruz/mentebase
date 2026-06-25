"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Mascot } from "@/components/shared/mascot";
import { Button } from "@/components/shared/button";
import type {
  PersonalityApiResponse,
  PersonalityResult,
  QAPair,
} from "@/lib/personality/types";
import { cn } from "@/lib/utils";

type Phase = "intro" | "active" | "loading" | "result";

async function callPersonalityApi(
  answers: QAPair[],
): Promise<PersonalityApiResponse> {
  const res = await fetch("/api/personality", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error ?? "No pudimos continuar el test");
  }
  return data as PersonalityApiResponse;
}

/**
 * Test de personalidad — conversación guiada con Groq (flujo tipo LangGraph).
 * Recomienda vídeos reales del catálogo según las respuestas.
 */
export function PersonalityTest() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [history, setHistory] = useState<QAPair[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [step, setStep] = useState(0);
  const [total, setTotal] = useState(4);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PersonalityResult | null>(null);

  const start = useCallback(async () => {
    setPhase("loading");
    setError(null);
    try {
      const data = await callPersonalityApi([]);
      if (data.status === "question") {
        setCurrentQuestion(data.question);
        setStep(data.step);
        setTotal(data.total);
        setPhase("active");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al iniciar");
      setPhase("intro");
    }
  }, []);

  const submitAnswer = useCallback(async () => {
    const answer = input.trim();
    if (!answer || phase !== "active") return;

    const nextHistory: QAPair[] = [
      ...history,
      { question: currentQuestion, answer },
    ];

    setPhase("loading");
    setError(null);
    setInput("");

    try {
      const data = await callPersonalityApi(nextHistory);
      if (data.status === "result") {
        setHistory(nextHistory);
        setResult(data.result);
        setPhase("result");
        return;
      }
      setHistory(nextHistory);
      setCurrentQuestion(data.question);
      setStep(data.step);
      setTotal(data.total);
      setPhase("active");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al enviar");
      setPhase("active");
      setInput(answer);
    }
  }, [currentQuestion, history, input, phase]);

  const reset = () => {
    setPhase("intro");
    setHistory([]);
    setCurrentQuestion("");
    setStep(0);
    setInput("");
    setError(null);
    setResult(null);
  };

  return (
    <Section
      id="test"
      spacing="personality"
      variant="muted"
      aria-label="Test de personalidad"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="blob-lila -left-32 top-0 h-80 w-80 opacity-25"
        style={{ background: "var(--accent)" }}
      />

      <Container className="relative">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <Eyebrow className="mb-3">Descubre tu perfil</Eyebrow>
            <h2 className="font-display text-display-md text-ink-primary">
              Test de personalidad MenteBase
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-body-md text-ink-secondary">
              Cuatro preguntas breves. Analizamos tus respuestas con la
              narrativa real del canal y te sugerimos conversaciones para ti.
            </p>
          </div>

          <div
            className={cn(
              "mt-12 overflow-hidden rounded-[var(--radius-xl)] border border-border",
              "bg-surface shadow-md",
            )}
          >
            {/* Progress */}
            {phase !== "intro" && (
              <div className="border-b border-border bg-accent-soft/50 px-6 py-4">
                <div className="flex items-center justify-between text-body-sm text-ink-secondary">
                  <span>
                    Pregunta{" "}
                    <span className="tabular-nums font-medium text-ink-primary">
                      {phase === "result" ? total : step}
                    </span>{" "}
                    de <span className="tabular-nums">{total}</span>
                  </span>
                  {phase !== "result" && (
                    <div className="h-1.5 w-32 overflow-hidden rounded-full bg-border">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-[var(--duration-normal)]"
                        style={{
                          width: `${((step - 1) / total) * 100}%`,
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="p-6 md:p-10">
              {phase === "intro" && (
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 w-28">
                    <Mascot pose="saludo" size={140} alt="" />
                  </div>
                  <p className="max-w-md text-body-md text-ink-secondary">
                    No hay respuestas correctas. Solo queremos entender cómo
                    vives tu mente en el día a día — como en el canal.
                  </p>
                  <Button
                    type="button"
                    onClick={start}
                    className="mt-8"
                  >
                    Empezar el test
                  </Button>
                </div>
              )}

              {phase === "loading" && (
                <p className="py-8 text-center text-body-md text-ink-secondary">
                  Pensando la siguiente pregunta…
                </p>
              )}

              {phase === "active" && (
                <div className="space-y-8">
                  <blockquote className="font-display text-heading-sm leading-snug text-ink-primary">
                    {currentQuestion}
                  </blockquote>
                  <div className="space-y-4">
                    <label htmlFor="personality-answer" className="sr-only">
                      Tu respuesta
                    </label>
                    <textarea
                      id="personality-answer"
                      rows={4}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                          void submitAnswer();
                        }
                      }}
                      placeholder="Escribe con honestidad, sin filtro…"
                      className={cn(
                        "w-full resize-none rounded-[var(--radius-lg)] border border-border",
                        "bg-canvas px-4 py-3 text-body-md text-ink-primary",
                        "placeholder:text-ink-tertiary focus-ring",
                      )}
                    />
                    <Button
                      type="button"
                      size="md"
                      disabled={!input.trim()}
                      onClick={() => void submitAnswer()}
                      icon={<span>→</span>}
                      className="disabled:opacity-40 disabled:hover:translate-y-0"
                    >
                      Siguiente
                    </Button>
                  </div>
                </div>
              )}

              {phase === "result" && result && (
                <div className="space-y-10">
                  <div className="text-center">
                    <p className="text-label font-medium text-accent">
                      Tu perfil
                    </p>
                    <h3 className="mt-2 font-display text-display-md text-ink-primary">
                      {result.profileTitle}
                    </h3>
                    <p className="mx-auto mt-4 max-w-lg text-body-md text-ink-secondary">
                      {result.profileSummary}
                    </p>
                    {result.traits.length > 0 && (
                      <ul className="mt-6 flex flex-wrap justify-center gap-2">
                        {result.traits.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-body-sm text-ink-primary"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <h4 className="font-display text-heading-sm text-ink-primary">
                      Conversaciones para ti
                    </h4>
                    <ul className="mt-6 space-y-4">
                      {result.recommendations.map((rec) => (
                        <li key={rec.videoId}>
                          <a
                            href={rec.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-button
                            className={cn(
                              "flex gap-4 overflow-hidden rounded-[var(--radius-lg)]",
                              "border border-border bg-canvas p-3",
                              "transition-colors duration-[var(--duration-fast)]",
                              "hover:border-accent/30 hover:bg-accent-soft/30 focus-ring",
                            )}
                          >
                            <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-md">
                              <Image
                                src={rec.thumbnail}
                                alt=""
                                fill
                                sizes="128px"
                                className="object-cover"
                              />
                            </div>
                            <div className="min-w-0 py-1">
                              <p className="font-display text-body-md leading-snug text-ink-primary">
                                {rec.title}
                              </p>
                              <p className="mt-1 text-body-sm text-ink-secondary">
                                {rec.reason}
                              </p>
                            </div>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      data-button
                      onClick={reset}
                      className="text-body-sm text-ink-secondary underline-offset-2 hover:text-accent hover:underline focus-ring rounded-sm"
                    >
                      Repetir el test
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <p className="mt-4 text-center text-body-sm text-red-600 dark:text-red-400">
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
