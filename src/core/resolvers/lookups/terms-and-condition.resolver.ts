import { TermsAndCondition } from '@/models/features/lookups/terms-and-condition/terms-and-condition';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { TermsAndConditionService } from '@/services/lookups/terms-and-condition.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const termsAndConditionResolver: ResolveFn<PaginatedList<TermsAndCondition>> = () => {
  const termsAndConditionService = inject(TermsAndConditionService);
  return termsAndConditionService.loadPaginatedSP(new PaginationParams());
};
