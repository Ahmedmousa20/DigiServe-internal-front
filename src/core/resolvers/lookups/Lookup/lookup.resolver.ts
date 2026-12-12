import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { LookupService } from '@/services/lookups/Lookup/lookup.service';
import { F } from '@angular/cdk/scrolling-module.d-ud2XrbF8';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';

export const lookupResolver: ResolveFn<PaginatedList<Lookup> > = (route: ActivatedRouteSnapshot) => {
  const lookupService = inject(LookupService);
  const id = route.paramMap.get('id');
  const filterOptions = {
    fkLookupTypeId: id ? +id : undefined,
  };
  return lookupService.loadPaginatedSP(new PaginationParams(), filterOptions);
};
