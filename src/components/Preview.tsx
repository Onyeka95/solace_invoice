import type { Business, DocData, DocumentType } from "@/lib/types";
import { naira, totals } from "@/lib/money";
import Image from "next/image";
import { theme } from "@/lib/theme";
import { documents } from "@/lib/documents";

export function Preview({ type, business: b, data: q }: { type: DocumentType; business: Business; data: DocData }) {
  const { subtotal, vat, total } = totals(q);
  const t = theme(b.color);
  const def = documents[type];
  const rows: [string, number][] = [["Subtotal", subtotal], ["Labour", q.labour], ["Discount", -q.discount], ["VAT", vat]];

  return (
    <article className="break-words p-4 text-xs shadow-md sm:p-8 sm:text-sm" style={{ backgroundColor: t.bg, color: t.ink }}>
      <header className="border-b-4 pb-3" style={{ borderColor: t.accent }}>
        {b.logo && <Image src={b.logo} alt="" width={64} height={64} unoptimized className="mb-2 size-16 object-contain" />}
        <h2 className="text-xl font-bold">{b.name || "Your business name"}</h2>
        <p>{b.address}</p>
        <p>{[b.phone, b.email].filter(Boolean).join(", ")}</p>
        {b.tin && <p>TIN: {b.tin}</p>}
      </header>
      <h3 className="mt-4 text-lg font-bold" style={{ color: t.accent }}>{def.title} {q.number}</h3>
      <p>{def.meta(q)}</p>
      <p className="mt-3 font-semibold">{q.clientName || "Client name"}</p>
      <p>{q.clientAddress}</p>
      <p>{q.clientPhone}</p>
      <table className="mt-4 w-full">
        <thead style={{ backgroundColor: t.accent, color: t.onAccent }}>
          <tr>
            <th className="p-1 text-left">Item</th><th className="p-1">Qty</th>
            <th className="p-1 text-right">Price</th><th className="p-1 text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          {q.items.map((i) => (
            <tr key={i.id} className="border-b border-slate-200">
              <td className="p-1">{i.description}</td>
              <td className="p-1 text-center">{i.quantity}</td>
              <td className="p-1 text-right">{naira(i.unitPrice)}</td>
              <td className="p-1 text-right">{naira(i.quantity * i.unitPrice)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="ml-auto mt-3 max-w-64">
        {rows.filter(([, n]) => n !== 0).map(([label, n]) => (
          <div key={label} className="flex justify-between"><dt>{label}</dt><dd>{naira(n)}</dd></div>
        ))}
        <div className="flex justify-between border-t border-slate-900 text-base font-bold"><dt>Total</dt><dd>{naira(total)}</dd></div>
        {def.after(q, total).map(([label, n]) => (
          <div key={label} className="flex justify-between font-semibold"><dt>{label}</dt><dd>{naira(n)}</dd></div>
        ))}
      </dl>
      {q.notes && <p className="mt-4 whitespace-pre-line">{q.notes}</p>}
      {def.text(q, b).map((line) => <p key={line} className="mt-3 whitespace-pre-line">{line}</p>)}
      <div className="mt-10 grid grid-cols-2 gap-6">
        <p className="border-t border-slate-500 pt-1">{b.signatory || "Authorised signature"}</p>
        <p className="border-t border-slate-500 pt-1">{def.secondSignature}</p>
      </div>
    </article>
  );
}
