import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ProfileService } from '@/services/Login/Profile.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const internalUserResolver: ResolveFn<PaginatedList<InternalUserProfile>> = () => {
  const paginationParams = new PaginationParams();
  paginationParams.orderBy = 'CreationDate';
  const service = inject(ProfileService);
  return service.loadInternalUsersPaginated(paginationParams);
};
