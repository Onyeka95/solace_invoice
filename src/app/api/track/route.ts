import { body, limited, text } from "@/lib/server/request";
import { save } from "@/lib/server/sheets";

export async function POST(req: Request) {
  if (limited(req)) return new Response(null, { status: 429 });
  const data = await body(req);
  const deviceId = text(data.deviceId, 60);
  const documentId = text(data.documentId, 150);
  const type = text(data.type, 10);
  const action = text(data.action, 10);
  if (!deviceId || !documentId || !["quotation", "invoice", "receipt"].includes(type) || !["download", "share"].includes(action))
    return new Response(null, { status: 400 });
  try {
    await save({ kind: "event", deviceId, documentId, type, action });
    return new Response(null, { status: 204 });
  } catch (e) {
    console.error(e);
    return new Response(null, { status: 502 });
  }
}
