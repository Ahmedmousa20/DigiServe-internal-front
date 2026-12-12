import { EXPIRED_INVOICE_SEARCH_BY_ENUM } from '@/enums/expired-invoice-search-by-enum';

// One of the "search by" radios of the extend expired invoice page
export interface ExpiredInvoiceSearchOption {
  id: string;
  searchBy: EXPIRED_INVOICE_SEARCH_BY_ENUM;
  // Translation key of the radio: the input label and placeholder follow it
  labelKey: string;
}
