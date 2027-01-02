import type { Metadata } from "next";
import { DocumentEditor } from "@/components/DocumentEditor";

export const metadata: Metadata = { title: "Create an invoice | GETRIQ" };

export default function InvoicePage() {
  return <DocumentEditor type="invoice" />;
}
