import { documents } from "./documents";
import type { DocumentType } from "./types";

const key = (type: DocumentType) => `last-number-${type}`;
const sequence = (n: string) => Number(n.match(/(\d+)$/)?.[1] ?? 0);

/** Next number after the last one downloaded or shared this year. */
export function suggestNumber(type: DocumentType) {
  const start = `${documents[type].prefix}-${new Date().getFullYear()}-`;
  let last = "";
  try {
    last = localStorage.getItem(key(type)) ?? "";
  } catch {}
  const next = last.startsWith(start) ? sequence(last) + 1 : 1;
  return start + String(next).padStart(4, "0");
}

export function rememberNumber(type: DocumentType, number: string) {
  try {
    const last = localStorage.getItem(key(type)) ?? "";
    const sameSeries = last.replace(/\d+$/, "") === number.replace(/\d+$/, "");
    if (!sameSeries || sequence(number) > sequence(last)) localStorage.setItem(key(type), number);
  } catch {}
}
