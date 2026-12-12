import { SubService } from '@/models/master/sub-service/subService';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { SubServiceService } from '@/services/lookups/sub-service.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';

export const subServiceResolver: ResolveFn<PaginatedList<SubService>> = (route: ActivatedRouteSnapshot)  => {
  const subServiceService = inject(SubServiceService);
  const id = route.paramMap.get('id');
  const filterOptions = {
    fkMainServiceId: id ? +id : undefined,
  };
  return subServiceService.loadPaginatedSP(new PaginationParams(),filterOptions);
};
