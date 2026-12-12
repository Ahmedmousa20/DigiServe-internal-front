import { BaseCrudService } from '@/abstracts/base-crud-service';
import { Role } from '@/models/auth/Role/Role';
import { UserRole } from '@/models/auth/User/UserRole';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';

export interface ChangePasswordRequest {
  // currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordResponse {
  message: string;
}

@CastResponseContainer({
  $default: {
    model: () => UserRole,
  },
  $pagination: {
    model: () => PaginatedList<UserRole>,
    unwrap: 'data',
    shape: { 'list.*': () => UserRole },
  },
})
@Injectable({
  providedIn: 'root',
})
@Injectable({
  providedIn: 'root',
})
export class UserRoleService extends BaseCrudService<UserRole> {
  override serviceName: string = 'RoleService';

  // @CastResponse(() => userProfile)
  // getCurrentUserProfile(): Observable<Role> {
  //   return this.http.get<Role>(`${this.getUrlSegment()}`, {
  //     withCredentials: true,
  //   });
  // }

  override getUrlSegment(): string {
    return this.urlService.URLS.USER_ROLE;
  }
}
