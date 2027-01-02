// The only file that saves data. Change this to move away from Google Sheets.
export type Record_ =
  | { kind: "signup"; name: string; email: string; consent: boolean }
  | { kind: "event"; deviceId: string; documentId: string; type: string; action: string };

export async function save(record: Record_) {
  const url = process.env.APPS_SCRIPT_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;
  if (!url || !secret) throw new Error("Sheet environment variables are missing");
  const res = await fetch(url, { method: "POST", body: JSON.stringify({ ...record, secret }), cache: "no-store" });
  const result = (await res.json()) as { ok?: boolean };
  if (!res.ok || !result.ok) throw new Error("The sheet did not save the record");
}
