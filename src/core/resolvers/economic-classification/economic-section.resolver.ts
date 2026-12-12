import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { EconomicSectionService } from '@/services/features/economic-classification/economic-section.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const economicSectionResolver: ResolveFn<PaginatedList<EconomicSection>> = () => {
  const economicSectionService = inject(EconomicSectionService);
  return economicSectionService.loadPaginated(new PaginationParams());
};
