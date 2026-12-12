import { LinkedAccountFilter } from './linked-account.filter';

/** Filter of the linked accounts lists (EF endpoint `linked-accounts/admin-paging`). */
export class LinkedAccountListFilter extends LinkedAccountFilter {
  declare requestNumber: string | null;
}
