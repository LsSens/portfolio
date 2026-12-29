import {
  type ChatMessage,
  checkInput,
  checkOutput,
  LIMITS,
  parseMessages,
  REMINDER,
  REPLIES,
  signReply,
  SYSTEM_PROMPT,
} from "./_lib/guard.js";
import { allowRequest } from "./_lib/rateLimit.js";

export const config = { maxDuration: 30 };

/** Modelos gratuitos do OpenRouter, em ordem de preferência. Todos aceitam desligar o raciocínio. */
const MODELS = [
  "google/gemma-4-31b-it:free",
  "google/gemma-4-26b-a4b-it:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
];
const TOTAL_TIMEOUT = 25_000;
const MODEL_TIMEOUT = 12_000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const sameOrigin = (request: Request) => {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return !!origin && new URL(origin).host === host;
  } catch {
    return false;
  }
};

/** Tenta um modelo por vez e devolve a primeira resposta com conteúdo, ou null. */
async function askModels(apiKey: string, messages: ChatMessage[]): Promise<string | null> {
  const deadline = AbortSignal.timeout(TOTAL_TIMEOUT);
  for (const model of MODELS) {
    if (deadline.aborted) break;
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.map(({ role, content }) => ({ role, content })),
            { role: "system", content: REMINDER },
          ],
          temperature: 0.3,
          max_tokens: 400,
          reasoning: { enabled: false },
        }),
        signal: AbortSignal.any([deadline, AbortSignal.timeout(MODEL_TIMEOUT)]),
      });
      const data = await response.json().catch(() => null);
      const content = data?.choices?.[0]?.message?.content;
      if (response.ok && typeof content === "string" && content.trim()) return content;
      // Nunca registrar a pergunta do visitante nem a chave.
      console.error("OpenRouter falhou", model, response.status, String(data?.error?.message ?? "sem conteúdo").slice(0, 200));
    } catch (error) {
      console.error("OpenRouter falhou", model, error instanceof Error ? error.name : "");
    }
  }
  return null;
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return json({ reply: REPLIES.busy }, 503);
  if (!sameOrigin(request)) return json({ error: "Origem não permitida" }, 403);

  const text = await request.text();
  if (text.length > LIMITS.bodyChars) return json({ error: "Mensagem muito longa" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: "Pedido inválido" }, 400);
  }
  const messages = parseMessages(body, apiKey);
  if (!messages) return json({ error: "Pedido inválido" }, 400);

  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "desconhecido";
  if (!allowRequest(ip)) return json({ reply: REPLIES.busy }, 429);

  const answer = (reply: string) => json({ reply, sig: signReply(apiKey, reply) });

  const blocked = checkInput(messages[messages.length - 1].content);
  if (blocked) return answer(blocked);

  const content = await askModels(apiKey, messages);
  return content ? answer(checkOutput(content)) : json({ reply: REPLIES.busy }, 503);
}
