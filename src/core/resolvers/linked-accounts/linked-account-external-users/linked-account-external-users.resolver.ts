import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { LinkedAccountExternalUsers } from '@/models/features/orders/linked-account-external-users/linked-account-external-users';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { LinkedAccountExternalUsersService } from '@/services/Orders/linked-account-external-users/linked-account-external-users.service';

export const linkedAccountExternalUsersResolver: ResolveFn<
  PaginatedList<LinkedAccountExternalUsers> | LinkedAccountExternalUsers
> = (route: ActivatedRouteSnapshot) => {
  const linkedAccountExternalUsersService = inject(LinkedAccountExternalUsersService);
  return linkedAccountExternalUsersService.loadLinkedAccountExternalUsersPaginated(
    new PaginationParams()
  );
};
