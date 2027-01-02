import type { DocumentType } from "./types";

export interface Signup { name: string; email: string; consent: boolean; sent: boolean }

function read<T>(key: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export const hasSignedUp = () => read<Signup>("signup") !== null;

/** Returns false only if the server rejects the details. A network problem never blocks a PDF. */
export async function signUp(details: Omit<Signup, "sent">) {
  let status = 0;
  try {
    const res = await fetch("/api/signup", {
      method: "POST", body: JSON.stringify(details), signal: AbortSignal.timeout(8000),
    });
    status = res.status;
  } catch {}
  if (status === 400) return false;
  write("signup", { ...details, sent: status === 204 });
  return true;
}

function deviceId() {
  let id = read<string>("device-id");
  if (!id) {
    id = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    write("device-id", id);
  }
  return id;
}

export function track(type: DocumentType, number: string, action: "download" | "share") {
  const signup = read<Signup>("signup");
  if (signup && !signup.sent) void signUp(signup); // retry an earlier failure
  const device = deviceId();
  void fetch("/api/track", {
    method: "POST",
    keepalive: true,
    body: JSON.stringify({ deviceId: device, documentId: `${device}/${type}/${number}`, type, action }),
  }).catch(() => {});
}
