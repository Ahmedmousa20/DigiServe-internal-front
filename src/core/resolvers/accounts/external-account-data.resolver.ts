import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ExternalAccountData } from '@/models/features/accounts/external-account-data/external-account-data';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ExternalAccountDataService } from '@/services/accounts/external-account-data.service';

export const externalAccountDataResolver: ResolveFn<PaginatedList<ExternalAccountData>> = () => {
  return inject(ExternalAccountDataService).loadPaginated(new PaginationParams());
};
