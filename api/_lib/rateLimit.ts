import { LIMITS } from "./guard.js";

/**
 * Limite por visitante, em memória. Cada instância da função tem o seu contador,
 * então ele segura abuso comum. O teto geral é a cota da chave no OpenRouter.
 */
const hits = new Map<string, number[]>();
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

export function allowRequest(ip: string, now = Date.now()): boolean {
  if (hits.size > 5_000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < DAY);
  const lastMinute = recent.filter((time) => now - time < MINUTE).length;
  if (recent.length >= LIMITS.perDay || lastMinute >= LIMITS.perMinute) return false;
  recent.push(now);
  hits.set(ip, recent);
  return true;
}
