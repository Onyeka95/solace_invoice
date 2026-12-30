export type DocumentType = "quotation" | "invoice" | "receipt";

export interface Business {
  name: string; address: string; phone: string; email: string;
  bank: string; signatory: string; tin: string;
  logo: string; color: string;
}

export interface LineItem {
  id: string; description: string; quantity: number; unitPrice: number;
}

export interface DocData {
  number: string; date: string;
  validUntil: string; dueDate: string; amountPaid: number; paymentDetails: string;
  received: number; method: string;
  clientName: string; clientPhone: string; clientAddress: string;
  items: LineItem[]; labour: number; discount: number; vat: boolean;
  notes: string; terms: string;
}
