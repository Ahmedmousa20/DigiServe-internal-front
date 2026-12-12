import { BaseCrudService } from '@/abstracts/base-crud-service';
import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';
@CastResponseContainer({
  $default: {
    model: () => InternalUserProfile,
  },
  $pagination: {
    model: () => PaginatedList<InternalUserProfile>,
    unwrap: 'data',
    shape: { 'list.*': () => InternalUserProfile },
  },
})
@Injectable({
  providedIn: 'root',
})
export class InternalUserService extends BaseCrudService<InternalUserProfile> {
  override serviceName: string = 'InternalUserService';
  override getUrlSegment(): string {
    return this.urlService.URLS.INTERNAL_USER_PROFILE;
  }
}
