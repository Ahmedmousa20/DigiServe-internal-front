import { Role } from '@/models/auth/Role/Role';
import { PaginationParams, PaginationParamsForRoles } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { RoleService } from '@/services/auth/Role.sevice';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const roleResolver: ResolveFn<PaginatedList<Role>> = () => {
  const roleService = inject(RoleService);
  var paginationParam = new PaginationParamsForRoles();
  return roleService.loadPaginated(paginationParam);
};
