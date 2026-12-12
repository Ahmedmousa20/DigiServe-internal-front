// Invoice with the user-facing number of its request (linked account or service request)
export interface InvoiceDetails {
  id: number;
  requestNumber: string;
  invoiceNumber: string;
  isPaid: boolean;
  amount: number;
  amountDue?: number | null;
  paymentDate?: string | null;
  dueDate?: string | null;
  expiryDate?: string | null;
  fkBankId: number;
  note?: string | null;
  invoiceAccount: string;
  newestExpiredInvoiceNumber?: string | null;
  validInvoiceNumber?: string | null;
}
 