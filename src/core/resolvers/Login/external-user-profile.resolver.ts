import { userProfile } from '@/models/features/Login/Profile';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ProfileService } from '@/services/Login/Profile.service';
import { inject } from '@angular/core';
import {ResolveFn } from '@angular/router';

export const externalUserProfileResolver: ResolveFn<PaginatedList<userProfile> | null> = () => {
  const profileService = inject(ProfileService);
  return profileService.loadExternalUsersPaginated(new PaginationParams());
};
