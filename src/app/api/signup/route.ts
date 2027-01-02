import { body, limited, text } from "@/lib/server/request";
import { save } from "@/lib/server/sheets";

export async function POST(req: Request) {
  if (limited(req)) return new Response(null, { status: 429 });
  const data = await body(req);
  const name = text(data.name, 80);
  const email = text(data.email, 120);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return new Response(null, { status: 400 });
  try {
    await save({ kind: "signup", name, email, consent: data.consent === true });
    return new Response(null, { status: 204 });
  } catch (e) {
    console.error(e);
    return new Response(null, { status: 502 });
  }
}
