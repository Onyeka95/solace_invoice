import Link from "next/link";
import { documents } from "@/lib/documents";

export default function Home() {
  return (
    <div className="mx-auto max-w-xl p-4">
      <h1 className="text-3xl font-bold">Quotes, invoices and receipts from your phone</h1>
      <ul className="mt-6 divide-y divide-slate-200 rounded-lg bg-white">
        {Object.entries(documents).map(([type, d]) => (
          <li key={type} className="p-4">
            <Link href={`/${type}`} className="text-xl font-semibold text-[#195682] underline">Create {type === "invoice" ? "an" : "a"} {type}</Link>
            <p className="text-slate-600">{d.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
