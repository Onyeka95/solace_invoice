import type { Metadata } from "next";
import { DocumentEditor } from "@/components/DocumentEditor";

export const metadata: Metadata = { title: "Create a receipt | Solace Invoice" };

export default function ReceiptPage() {
  return <DocumentEditor type="receipt" />;
}
