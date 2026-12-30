import type { ComponentType } from "react";
import { InvoiceFields } from "@/components/InvoiceFields";
import { QuotationFields } from "@/components/QuotationFields";
import { ReceiptFields } from "@/components/ReceiptFields";
import { nairaInWords } from "./words";
import type { Business, DocData, DocumentType } from "./types";

export interface FieldsProps {
  value: DocData;
  set: <K extends keyof DocData>(key: K, v: DocData[K]) => void;
}

interface Definition {
  title: string; prefix: string; description: string; notes: string; secondSignature: string;
  Fields: ComponentType<FieldsProps>;
  meta: (d: DocData) => string;
  after: (d: DocData, total: number) => [string, number][];
  text: (d: DocData, b: Business) => string[];
  next?: DocumentType;
}

const balance = (total: number, paid: number): [string, number] =>
  paid > total ? ["Overpaid by", paid - total] : ["Balance", total - paid];

export const documents: Record<DocumentType, Definition> = {
  quotation: {
    title: "Quotation", prefix: "QT", description: "Give a client your price before work starts.",
    notes: "Thank you for the opportunity to quote for this work.", secondSignature: "Client acceptance",
    Fields: QuotationFields, next: "invoice",
    meta: (d) => `Date: ${d.date}. Valid until: ${d.validUntil}`,
    after: () => [],
    text: (d, b) => [d.terms, b.bank && `Bank details: ${b.bank}`].filter(Boolean),
  },
  invoice: {
    title: "Invoice", prefix: "INV", description: "Request payment for work or goods.",
    notes: "Thank you for your business.", secondSignature: "Received by",
    Fields: InvoiceFields, next: "receipt",
    meta: (d) => `Date: ${d.date}. Due date: ${d.dueDate}`,
    after: (d, total) => [["Amount paid", d.amountPaid], balance(total, d.amountPaid)],
    text: (d, b) => {
      const details = d.paymentDetails || b.bank;
      return details ? [`Payment details: ${details}`] : [];
    },
  },
  receipt: {
    title: "Receipt", prefix: "RC", description: "Confirm money you have received.",
    notes: "Payment received with thanks.", secondSignature: "Customer signature",
    Fields: ReceiptFields,
    meta: (d) => `Date: ${d.date}. Payment method: ${d.method}`,
    after: (d, total) => [["Amount received", d.received], balance(total, d.received)],
    text: (d) => [`Amount received in words: ${nairaInWords(d.received)}`],
  },
};
