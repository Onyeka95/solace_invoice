import type { DocData, DocumentType } from "@/lib/types";
import { documents } from "@/lib/documents";
import { Field } from "./Field";
import { ItemsEditor } from "./ItemsEditor";

export function DocumentForm({ type, value: q, onChange }: { type: DocumentType; value: DocData; onChange: (d: DocData) => void }) {
  const { title, Fields } = documents[type];
  const set = <K extends keyof DocData>(key: K, v: DocData[K]) => onChange({ ...q, [key]: v });

  return (
    <section className="space-y-3 rounded-lg bg-white p-4">
      <h2 className="text-lg font-semibold text-[#195682]">{title} details</h2>
      <Field label={`${title} number`} value={q.number} onChange={(v) => set("number", v)} />
      <Field label="Date" type="date" value={q.date} onChange={(v) => set("date", v)} />
      <Field label="Client name" value={q.clientName} onChange={(v) => set("clientName", v)} />
      <Field label="Client phone" type="tel" value={q.clientPhone} onChange={(v) => set("clientPhone", v)} />
      <Field label="Client address" value={q.clientAddress} onChange={(v) => set("clientAddress", v)} />
      <ItemsEditor items={q.items} onChange={(items) => set("items", items)} />
      <Field label="Labour charge (₦)" type="number" value={q.labour} onChange={(v) => set("labour", Number(v))} />
      <Field label="Discount (₦)" type="number" value={q.discount} onChange={(v) => set("discount", Number(v))} />
      <label className="flex items-center gap-2 py-1">
        <input type="checkbox" className="size-5 accent-[#195682]" checked={q.vat} onChange={(e) => set("vat", e.target.checked)} />
        Add VAT (7.5%)
      </label>
      <Field label="Notes" multiline value={q.notes} onChange={(v) => set("notes", v)} />
      <Fields value={q} set={set} />
    </section>
  );
}
