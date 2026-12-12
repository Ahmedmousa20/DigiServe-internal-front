import { LookupType } from '@/models/features/lookups/Lookup-type/lookup-type';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { LookupTypeService } from '@/services/lookups/LookupType/LookupType.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const lookupTypeResolver: ResolveFn<PaginatedList<LookupType>> = () => {
  const lookupType = inject(LookupTypeService);
  return lookupType.loadPaginatedSP(new PaginationParams());
};
