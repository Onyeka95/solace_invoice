"use client";
import { useEffect } from "react";
import { emptyDoc, isoDate } from "@/lib/draft";
import { suggestNumber } from "@/lib/numbering";
import type { Business, DocData, DocumentType } from "@/lib/types";
import { useStored } from "@/lib/useStored";
import { BusinessForm } from "./BusinessForm";
import { ConvertButton } from "./ConvertButton";
import { DocumentForm } from "./DocumentForm";
import { DownloadButton } from "./DownloadButton";
import { Preview } from "./Preview";

const emptyBusiness = (): Business => ({
  name: "", address: "", phone: "", email: "", bank: "", signatory: "", tin: "", logo: "", color: "#ffffff",
});

export function DocumentEditor({ type }: { type: DocumentType }) {
  const [saved, setBusiness, businessReady] = useStored("business", emptyBusiness);
  const [stored, setData, ready] = useStored<DocData>(`${type}-draft`, () => emptyDoc(type));
  const business = { ...emptyBusiness(), ...saved };
  // Fills in fields that drafts saved in earlier stages do not have
  const data = { ...emptyDoc(type), ...stored };

  useEffect(() => {
    if (!ready || stored.date) return;
    setData((d) => ({
      ...d,
      number: suggestNumber(type),
      date: isoDate(),
      validUntil: isoDate(30),
      dueDate: isoDate(14),
    }));
  }, [ready, stored.date, setData, type]);

  if (!ready || !businessReady) return <p className="p-4">Loading your details…</p>;

  return (
    <div className="mx-auto grid max-w-6xl gap-4 p-4 lg:grid-cols-2">
      <div className="space-y-4">
        <BusinessForm value={business} onChange={setBusiness} />
        <DocumentForm type={type} value={data} onChange={setData} />
      </div>
      <div className="self-start">
        <DownloadButton type={type} business={business} data={data} />
        <ConvertButton type={type} data={data} />
        <button type="button" className="mb-3 py-2 text-[#195682] underline"
          onClick={() => window.confirm("Clear this form and start a new one?") && setData(emptyDoc(type))}>
          Start a new {type}
        </button>
        <Preview type={type} business={business} data={data} />
      </div>
    </div>
  );
}
