import { Category } from '@/models/features/Economic/categories/categorie';
import { Group } from '@/models/features/Economic/Group';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { CategoryService } from '@/services/Econnomic/Category.service';
import { GroupService } from '@/services/Econnomic/Group.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { forkJoin, map } from 'rxjs';

export interface CategoryResolverData {
  list: Category[];
  group: Group;
}

export const CategoryResolver: ResolveFn<CategoryResolverData | null> = (
  route: ActivatedRouteSnapshot
) => {
  const groupService = inject(GroupService);
  const categoryService = inject(CategoryService);

  const fKClassificationGroupId = Number(route.paramMap.get('id'));
  if (!fKClassificationGroupId) return null;

  const filterOptions = {
    fKClassificationGroupId: fKClassificationGroupId,
  };

  return forkJoin({
    // ✅ Transform the paginated response to return only `list`
    list: categoryService
      .loadPaginated(new PaginationParams(), filterOptions)
      .pipe(map((data: PaginatedList<Category>) => data.list)),
    group: groupService.getById(fKClassificationGroupId).pipe(map((data: Group) => data)),
  });
};

