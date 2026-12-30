import type { Metadata } from "next";
import { DocumentEditor } from "@/components/DocumentEditor";

export const metadata: Metadata = { title: "Create a quotation | Solace Invoice" };

export default function QuotationPage() {
  return <DocumentEditor type="quotation" />;
}
