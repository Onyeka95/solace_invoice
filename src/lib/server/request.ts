const hits = new Map<string, { count: number; reset: number }>();

// Best effort: each server instance counts separately. Generous, as phone networks share IPs.
export function limited(req: Request, max = 60) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const hit = hits.get(ip);
  if (!hit || hit.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  return ++hit.count > max;
}

export async function body(req: Request): Promise<Record<string, unknown>> {
  try {
    const json: unknown = await req.json();
    return json && typeof json === "object" ? (json as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
