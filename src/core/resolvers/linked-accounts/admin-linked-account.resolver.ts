import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

// No status filter - the page opens with all requests, same as paging and reset
export const adminLinkedAccountResolver: ResolveFn<PaginatedList<LinkedAccount>> = () => {
  const linkedAccountService = inject(LinkedAccountService);
  return linkedAccountService.loadLinkedAccountsPaginated(new PaginationParams());
};
