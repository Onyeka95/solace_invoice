"use client";
import { useRouter } from "next/navigation";
import { documents } from "@/lib/documents";
import { emptyDoc, isoDate } from "@/lib/draft";
import { suggestNumber } from "@/lib/numbering";
import { totals } from "@/lib/money";
import type { DocData, DocumentType } from "@/lib/types";

export function ConvertButton({ type, data }: { type: DocumentType; data: DocData }) {
  const router = useRouter();
  const next = documents[type].next;
  if (!next) return null;
  const name = documents[next].title.toLowerCase();

  function convert(to: DocumentType) {
    const key = `${to}-draft`;
    try {
      const old = JSON.parse(localStorage.getItem(key) ?? "null") as DocData | null;
      if (old?.clientName && !window.confirm(`Replace your saved ${name} draft?`)) return;
      const draft: DocData = {
        ...emptyDoc(to),
        clientName: data.clientName, clientPhone: data.clientPhone, clientAddress: data.clientAddress,
        items: data.items, labour: data.labour, discount: data.discount, vat: data.vat,
        // Keeps the same sequence: QT-2026-0007 becomes INV-2026-0007
        number: data.number.startsWith(`${documents[type].prefix}-`)
          ? data.number.replace(documents[type].prefix, documents[to].prefix)
          : suggestNumber(to),
        date: isoDate(),
        dueDate: isoDate(14),
        received: to === "receipt" ? data.amountPaid || totals(data).total : 0,
      };
      localStorage.setItem(key, JSON.stringify(draft));
      router.push(`/${to}`);
    } catch {
      window.alert("Your phone did not allow the draft to be saved.");
    }
  }

  return (
    <button type="button" onClick={() => convert(next)} className="mb-3 w-full rounded-md border border-[#195682] bg-white py-3 font-semibold text-[#195682]">
      Convert to {name}
    </button>
  );
}
