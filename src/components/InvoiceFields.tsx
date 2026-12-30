import type { FieldsProps } from "@/lib/documents";
import { Field } from "./Field";

export function InvoiceFields({ value, set }: FieldsProps) {
  return (
    <>
      <Field label="Due date" type="date" value={value.dueDate} onChange={(v) => set("dueDate", v)} />
      <Field label="Amount already paid (₦)" type="number" value={value.amountPaid} onChange={(v) => set("amountPaid", Number(v))} />
      <Field label="Payment details (blank uses your bank details)" multiline value={value.paymentDetails} onChange={(v) => set("paymentDetails", v)} />
    </>
  );
}
