import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { forkJoin, map } from 'rxjs';
import { NonObjection } from '@/models/features/setting/NonObjection/NonObjection';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { NonObjectionService } from '@/services/setting/NonObjection/NonObjection.service';
import { EnumValueService } from '@/services/setting/EnumValueService.service';
import { Enum_Main } from '@/enums/EnumMain/EnumMain';

export interface NonObjectionResolverData {
  list: PaginatedList<NonObjection>;
  enumValues: any;
}

export const NonObjectionResolver: ResolveFn<NonObjectionResolverData> = (
  route: ActivatedRouteSnapshot
) => {
  const nonObjectionService = inject(NonObjectionService);
  const enumValueService = inject(EnumValueService);

  return forkJoin({
    list: nonObjectionService.loadPaginated(new PaginationParams()),

    enumValues: enumValueService.GetAllEnumValue(Enum_Main.Categories),
  });
};
