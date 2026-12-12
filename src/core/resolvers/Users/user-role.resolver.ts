import { UserRole } from '@/models/auth/User/UserRole';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { UserRoleService } from '@/services/auth/UserRole.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';

// export const UserRoleResolver: ResolveFn<PaginatedList<UserRole>> = () => {
//   const roleService = inject(UserRoleService);
//   return roleService.loadPaginatedSP(new PaginationParams());
// };

export const UserRoleResolver: ResolveFn<PaginatedList<UserRole>> = (
  route: ActivatedRouteSnapshot
) => {
  const userRoleService = inject(UserRoleService);
  const id = route.paramMap.get('id');
  const filterOptions = {
    roleId: id,
  };
  return userRoleService.loadPaginatedSP(new PaginationParams(), filterOptions);
  // return userRoleService.loadPaginatedSP(new PaginationParams());
};
