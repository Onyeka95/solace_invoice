import type { LineItem } from "@/lib/types";
import { Field } from "./Field";

export const newItem = (): LineItem => ({
  id: `${Date.now()}-${Math.random()}`, description: "", quantity: 1, unitPrice: 0,
});

export function ItemsEditor({ items, onChange }: { items: LineItem[]; onChange: (i: LineItem[]) => void }) {
  const update = (id: string, patch: Partial<LineItem>) =>
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.id} className="space-y-2 border-b border-slate-200 pb-3">
          <Field label="Item" value={item.description} onChange={(v) => update(item.id, { description: v })} />
          <div className="grid grid-cols-2 gap-2">
            <Field label="Quantity" type="number" value={item.quantity} onChange={(v) => update(item.id, { quantity: Number(v) })} />
            <Field label="Unit price (₦)" type="number" value={item.unitPrice} onChange={(v) => update(item.id, { unitPrice: Number(v) })} />
          </div>
          <button type="button" className="py-1 text-sm text-red-700" onClick={() => onChange(items.filter((i) => i.id !== item.id))}>
            Remove item
          </button>
        </div>
      ))}
      <button type="button" className="w-full rounded-md border border-[#195682] py-2 font-medium text-[#195682]" onClick={() => onChange([...items, newItem()])}>
        Add item
      </button>
    </div>
  );
}
