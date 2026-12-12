import { STATUS_ENUM } from '@/enums/status-enum';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { LinkedAccountFilter } from '@/models/features/orders/linked-account/linked-account.filter';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { CookieService } from '@/services/shared/cookie.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
export const linkedAccountResolver: ResolveFn<PaginatedList<LinkedAccount> | LinkedAccount> = (
  route: ActivatedRouteSnapshot
) => {
  const linkedAccountService = inject(LinkedAccountService);
  const cookieService = inject(CookieService);
  const filter = new LinkedAccountFilter();
  // Holders of the read-only role (alone or with another role) get the same unfiltered call as
  // the admin list, so linked accounts show too
  if (!cookieService.hasReadOnlyRole()) {
    filter.statusId = STATUS_ENUM.WAITING_FOR_LINKED;
  }
  // Same EF endpoint (linked-accounts/admin-paging) the page uses for search and paging
  return linkedAccountService.loadLinkedAccountsPaginated(new PaginationParams(), {
    ...filter,
  });
};
