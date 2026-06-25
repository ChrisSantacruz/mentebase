import { runPersonalityGraph } from "@/lib/personality/graph";
import type { QAPair } from "@/lib/personality/types";
import { PERSONALITY_TOTAL_QUESTIONS } from "@/lib/personality/types";

export const runtime = "nodejs";

interface Body {
  answers?: QAPair[];
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Body;
    const answers = Array.isArray(body.answers) ? body.answers : [];

    if (answers.length > PERSONALITY_TOTAL_QUESTIONS) {
      return Response.json(
        { error: "Demasiadas respuestas" },
        { status: 400 },
      );
    }

    for (const pair of answers) {
      if (
        typeof pair?.question !== "string" ||
        typeof pair?.answer !== "string" ||
        !pair.question.trim() ||
        !pair.answer.trim()
      ) {
        return Response.json({ error: "Formato de respuesta inválido" }, { status: 400 });
      }
    }

    const result = await runPersonalityGraph(answers);
    return Response.json(result);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Error al procesar el test";
    console.error("[personality]", err);
    return Response.json({ error: message }, { status: 500 });
  }
}
