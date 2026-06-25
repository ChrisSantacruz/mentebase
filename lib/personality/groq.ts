import "server-only";
import Groq from "groq-sdk";

export const GROQ_MODEL = "llama-3.3-70b-versatile";

let client: Groq | null = null;

export function getGroq(): Groq {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY no configurada");
  }
  if (!client) {
    client = new Groq({ apiKey });
  }
  return client;
}

export async function groqJson<T>(system: string, user: string): Promise<T> {
  const groq = getGroq();
  const completion = await groq.chat.completions.create({
    model: GROQ_MODEL,
    temperature: 0.7,
    max_completion_tokens: 1024,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    response_format: { type: "json_object" },
  });

  const raw = completion.choices[0]?.message?.content?.trim();
  if (!raw) throw new Error("Respuesta vacía del modelo");
  return JSON.parse(raw) as T;
}

export async function groqText(system: string, user: string): Promise<string> {
  const groq = getGroq();
  const completion = await groq.chat.completions.create({
    model: GROQ_MODEL,
    temperature: 0.8,
    max_completion_tokens: 256,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
  });
  const text = completion.choices[0]?.message?.content?.trim();
  if (!text) throw new Error("Respuesta vacía del modelo");
  return text;
}
