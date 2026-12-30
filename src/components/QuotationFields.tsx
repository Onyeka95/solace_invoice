import type { FieldsProps } from "@/lib/documents";
import { Field } from "./Field";

export function QuotationFields({ value, set }: FieldsProps) {
  return (
    <>
      <Field label="Valid until" type="date" value={value.validUntil} onChange={(v) => set("validUntil", v)} />
      <Field label="Terms and conditions" multiline value={value.terms} onChange={(v) => set("terms", v)} />
    </>
  );
}
