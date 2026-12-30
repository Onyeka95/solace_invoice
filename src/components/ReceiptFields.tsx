import type { FieldsProps } from "@/lib/documents";
import { Field, inputClass } from "./Field";

export function ReceiptFields({ value, set }: FieldsProps) {
  return (
    <>
      <Field label="Total amount received (₦)" type="number" value={value.received} onChange={(v) => set("received", Number(v))} />
      <label className="block text-sm font-medium text-slate-700">
        Payment method
        <select className={inputClass} value={value.method} onChange={(e) => set("method", e.target.value)}>
          {["Cash", "Bank transfer", "POS", "Other"].map((m) => <option key={m}>{m}</option>)}
        </select>
      </label>
    </>
  );
}
