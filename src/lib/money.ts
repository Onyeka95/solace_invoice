import type { DocData } from "./types";

export const naira = (n: number) =>
  `₦${n.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function totals(q: DocData) {
  const subtotal = q.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
  const beforeVat = Math.max(0, subtotal + q.labour - q.discount);
  const vat = q.vat ? beforeVat * 0.075 : 0;
  return { subtotal, vat, total: beforeVat + vat };
}
