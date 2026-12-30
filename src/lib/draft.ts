import { documents } from "./documents";
import type { DocData, DocumentType } from "./types";

// YYYY-MM-DD in the phone's own time zone, a number of days from today
export const isoDate = (days = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-CA");
};

export const emptyDoc = (type: DocumentType): DocData => ({
  number: "", date: "", validUntil: "", dueDate: "", amountPaid: 0, paymentDetails: "",
  received: 0, method: "Bank transfer",
  clientName: "", clientPhone: "", clientAddress: "",
  items: [{ id: "first", description: "", quantity: 1, unitPrice: 0 }],
  labour: 0, discount: 0, vat: false,
  notes: documents[type].notes,
  terms: "A part payment is required before work starts. The balance is due on completion.",
});
