import { STATUS_ENUM } from '@/enums/status-enum';
import { CapabilitiesHeadquarter } from '@/models/features/linked-accounts/capabilities-headquarter';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { LinkedAccountFilter } from '@/models/features/orders/linked-account/linked-account.filter';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { CapabilitiesHeadquarterService } from '@/services/features/linked-account/capabilities-headquarter.service';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
const filter = new LinkedAccountFilter();
export const capabilitiesHeadquartersResolver: ResolveFn<
  PaginatedList<CapabilitiesHeadquarter> | CapabilitiesHeadquarter
> = (route: ActivatedRouteSnapshot) => {
  const linkedAccountId = route.paramMap.get('linkedAccountId');

  const capabilitiesHeadquarterService = inject(CapabilitiesHeadquarterService);

  return capabilitiesHeadquarterService.getByLinkedAccountId(
    linkedAccountId ? +linkedAccountId : 0
  );
};
