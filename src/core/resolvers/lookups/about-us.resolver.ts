import { AboutUs } from '@/models/features/lookups/about-us/aboutUs';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { AboutUsService } from '@/services/lookups/about-us.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const aboutUsResolver: ResolveFn<PaginatedList<AboutUs>> = () => {
  const aboutUsService = inject(AboutUsService);
  return aboutUsService.loadPaginatedSP(new PaginationParams());
};
