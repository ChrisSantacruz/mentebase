import "server-only";
import {
  getCatalogForLLM,
  resolveRecommendations,
  toVideoRecommendations,
} from "./catalog-context";
import { groqJson, groqText } from "./groq";
import type { PersonalityResult, QAPair } from "./types";
import { PERSONALITY_TOTAL_QUESTIONS } from "./types";

/**
 * LangGraph-style flow (state machine):
 *   START → ask_question* → analyze → END
 *
 * State = { qa: QAPair[] }. Each step advances one node based on |qa|.
 */

const SYSTEM_BASE = `Eres el asistente de MenteBase, un canal de psicología cotidiana en formato de dos voces.
Tono: cercano, curioso, sin juicio, sin tecnicismos clínicos. Español de Latinoamérica.
Nunca inventes vídeos: solo puedes recomendar videoId del catálogo proporcionado.`;

async function nodeAskQuestion(qa: QAPair[]): Promise<string> {
  const catalog = getCatalogForLLM();
  const step = qa.length + 1;
  const history =
    qa.length === 0
      ? "Aún no hay respuestas."
      : qa.map((p, i) => `${i + 1}. P: ${p.question}\n   R: ${p.answer}`).join("\n");

  const user = `Catálogo de conversaciones reales del canal (referencia de temas):
${JSON.stringify(catalog, null, 0)}

Historial:
${history}

Genera la pregunta ${step} de ${PERSONALITY_TOTAL_QUESTIONS} para un mini test de personalidad psicológica cotidiana.
Debe ser una sola pregunta abierta, personal, que ayude a entender hábitos, emociones o patrones.
No repitas temas ya preguntados. Máximo 2 oraciones.`;

  return groqText(SYSTEM_BASE, user);
}

async function nodeAnalyze(qa: QAPair[]): Promise<PersonalityResult> {
  const catalog = getCatalogForLLM();
  const history = qa
    .map((p, i) => `${i + 1}. P: ${p.question}\n   R: ${p.answer}`)
    .join("\n");

  const user = `Catálogo (solo estos videoId existen):
${JSON.stringify(catalog, null, 0)}

Respuestas del usuario:
${history}

Analiza el perfil psicológico cotidiano del usuario y recomienda exactamente 3 vídeos del catálogo.

Responde SOLO JSON con esta forma:
{
  "profileTitle": "título corto del perfil (ej. El observador reflexivo)",
  "profileSummary": "2-3 oraciones validantes, sin diagnosticar",
  "traits": ["rasgo1", "rasgo2", "rasgo3"],
  "recommendedVideoIds": ["id1", "id2", "id3"],
  "reasons": ["por qué id1", "por qué id2", "por qué id3"]
}`;

  const data = await groqJson<{
    profileTitle: string;
    profileSummary: string;
    traits: string[];
    recommendedVideoIds: string[];
    reasons: string[];
  }>(SYSTEM_BASE, user);

  const picks = resolveRecommendations(
    data.recommendedVideoIds ?? [],
    data.reasons ?? [],
  );

  return {
    profileTitle: data.profileTitle || "Tu perfil cotidiano",
    profileSummary:
      data.profileSummary ||
      "Tus respuestas muestran curiosidad por entenderte sin juzgarte.",
    traits: (data.traits ?? []).slice(0, 4),
    recommendations: toVideoRecommendations(picks),
  };
}

/** Run one graph step from completed Q&A pairs (answers already in qa). */
export async function runPersonalityGraph(
  qa: QAPair[],
): Promise<
  | { status: "question"; question: string; step: number; total: number }
  | { status: "result"; result: PersonalityResult }
> {
  if (qa.length >= PERSONALITY_TOTAL_QUESTIONS) {
    const result = await nodeAnalyze(qa);
    return { status: "result", result };
  }

  const question = await nodeAskQuestion(qa);
  return {
    status: "question",
    question,
    step: qa.length + 1,
    total: PERSONALITY_TOTAL_QUESTIONS,
  };
}
