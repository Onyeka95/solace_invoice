"use client";
import { useState } from "react";
import { rememberNumber } from "@/lib/numbering";
import { hasSignedUp, track } from "@/lib/tracking";
import { EmailForm } from "./EmailForm";
import type { Business, DocData, DocumentType } from "@/lib/types";

const primary = "w-full rounded-md bg-[#195682] py-3 font-semibold text-white disabled:opacity-50";

export function DownloadButton({ type, business, data }: { type: DocumentType; business: Business; data: DocData }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [made, setMade] = useState<{ key: string; file: File }>();
  const [signedUp, setSignedUp] = useState(hasSignedUp);
  const key = JSON.stringify([type, business, data]);
  // A PDF made before the latest edit is out of date
  const file = made?.key === key ? made.file : undefined;
  const complete =
    business.name.trim() && data.clientName.trim() && data.items.some((i) => i.description.trim()) &&
    (type !== "receipt" || data.received > 0);

  // Made first, shared on a second tap: phones only allow sharing straight after a tap
  async function create() {
    setBusy(true);
    setError("");
    try {
      const [{ pdf }, { DocumentPdf }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./DocumentPdf"),
      ]);
      const blob = await pdf(<DocumentPdf type={type} business={business} data={data} />).toBlob();
      const name = `${data.number || type}.pdf`.replace(/[\\/:*?"<>|]/g, "-");
      setMade({ key, file: new File([blob], name, { type: "application/pdf" }) });
    } catch (e) {
      console.error(e);
      setError("The PDF was not created. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  function download(f: File) {
    const url = URL.createObjectURL(f);
    const link = document.createElement("a");
    link.href = url;
    link.download = f.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    rememberNumber(type, data.number);
    track(type, data.number, "download");
  }

  async function share(f: File) {
    setError("");
    try {
      await navigator.share({ files: [f], title: f.name });
      rememberNumber(type, data.number);
      track(type, data.number, "share");
    } catch (e) {
      if (e instanceof Error && e.name !== "AbortError") setError("Sharing did not work. Download the PDF, then attach it.");
    }
  }

  return (
    <div className="mb-3 space-y-2">
      {!file && (
        <button type="button" className={primary} onClick={create} disabled={!complete || busy}>
          {busy ? "Creating PDF…" : "Create PDF"}
        </button>
      )}
      {file && !signedUp && <EmailForm onDone={() => setSignedUp(true)} />}
      {file && signedUp && navigator.canShare?.({ files: [file] }) && (
        <button type="button" className={primary} onClick={() => share(file)}>Share PDF</button>
      )}
      {file && signedUp && <button type="button" className={primary} onClick={() => download(file)}>Download PDF</button>}
      {!complete && <p className="text-sm text-slate-600">Add your business name, the client name and at least one item. A receipt also needs the amount received.</p>}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
