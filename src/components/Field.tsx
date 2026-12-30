interface Props {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel" | "date" | "number";
  multiline?: boolean;
}

export const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 focus:border-[#195682] focus:outline-2 focus:outline-[#195682]";

export function Field({ label, value, onChange, type = "text", multiline }: Props) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      {multiline ? (
        <textarea className={inputClass} rows={3} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          className={inputClass}
          type={type}
          min={type === "number" ? 0 : undefined}
          value={type === "number" && value === 0 ? "" : value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}
