import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';
import { forkJoin, map } from 'rxjs';
import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { Group } from '@/models/features/Economic/Group';
import { GroupFilter } from '@/models/features/Economic/Group-filter';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { GroupService } from '@/services/Econnomic/Group.service';
import { EconomicSectionService } from '@/services/features/economic-classification/economic-section.service';

export interface GroupResolverData {
  list: Group[];
  section: EconomicSection;
}

export const GroupResolver: ResolveFn<GroupResolverData | null> = (
  route: ActivatedRouteSnapshot
) => {
  const groupService = inject(GroupService);
  const sectionService = inject(EconomicSectionService);

  const sectionId = Number(route.paramMap.get('id'));
  if (!sectionId) return null;

  const filterOptions = { sectionId };

  return forkJoin({
    // ✅ Transform the paginated response to return only `list`
    list: groupService
      .loadPaginated(new PaginationParams(), filterOptions)
      .pipe(map((data: PaginatedList<Group>) => data.list)),

    section: sectionService.getById(sectionId)
          .pipe(map((data: EconomicSection) => data)),
  });
};
