import type { Business } from "@/lib/types";
import { Field } from "./Field";
import { BrandingFields } from "./BrandingFields";

const fields: [Exclude<keyof Business, "logo" | "color">, string][] = [
  ["name", "Business name"], ["address", "Address"], ["phone", "Phone"], ["email", "Email"],
  ["bank", "Bank details (optional)"], ["signatory", "Signature name (optional)"], ["tin", "TIN (optional)"],
];

export function BusinessForm({ value, onChange }: { value: Business; onChange: (b: Business) => void }) {
  return (
    <details open className="rounded-lg bg-white p-4">
      <summary className="cursor-pointer text-lg font-semibold text-[#195682]">Your business</summary>
      <div className="mt-3 space-y-3">
        {fields.map(([key, label]) => (
          <Field key={key} label={label} value={value[key]} onChange={(v) => onChange({ ...value, [key]: v })} />
        ))}
        <BrandingFields value={value} onChange={onChange} />
      </div>
    </details>
  );
}
