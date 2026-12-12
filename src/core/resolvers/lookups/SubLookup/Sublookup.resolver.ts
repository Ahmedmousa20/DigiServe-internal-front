import { SubLookup } from '@/models/features/lookups/SubLookup/Sublookup';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { SubLookupService } from '@/services/lookups/SubLookup/Sublookup.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';

export const SublookupResolver: ResolveFn<PaginatedList<SubLookup>> = (
  route: ActivatedRouteSnapshot
) => {
  const SublookupService = inject(SubLookupService);
  const id = route.paramMap.get('id');
  const filterOptions = {
    fkLookupId: id ? +id : undefined,
  };
  return SublookupService.loadPaginated(new PaginationParams(), filterOptions);
};
