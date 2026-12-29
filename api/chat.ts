import {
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

/** Modelos gratuitos do OpenRouter, em ordem de preferência. */
const MODELS = [
  "google/gemma-4-31b-it:free",
  "z-ai/glm-5.3:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
];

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

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        models: MODELS,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages.map(({ role, content }) => ({ role, content })),
          { role: "system", content: REMINDER },
        ],
        temperature: 0.3,
        max_tokens: 400,
        reasoning: { enabled: false },
      }),
      signal: AbortSignal.timeout(25_000),
    });
    if (!response.ok) {
      // Só o status: nunca registrar a pergunta do visitante nem a chave.
      console.error("OpenRouter respondeu", response.status);
      return json({ reply: REPLIES.busy }, 503);
    }
    const data = await response.json();
    return answer(checkOutput(String(data?.choices?.[0]?.message?.content ?? "")));
  } catch (error) {
    console.error("Falha ao chamar o OpenRouter", error instanceof Error ? error.name : "");
    return json({ reply: REPLIES.busy }, 503);
  }
}
