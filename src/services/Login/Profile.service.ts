import { BaseCrudService } from '@/abstracts/base-crud-service';
import { OptionsContract } from '@/contracts/options-contract';
import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { EmployeeUser } from '@/models/auth/User/employee-user';
import { userProfile } from '@/models/features/Login/Profile';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { PaginatedListResponseData } from '@/models/shared/response/paginated-list-response-data';
import { genericDateOnlyConvertor } from '@/utils/general-helper';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { catchError, map, Observable } from 'rxjs';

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
    model: () => userProfile,
  },
  $pagination: {
    model: () => PaginatedList<userProfile>,
    unwrap: 'data',
    shape: { 'list.*': () => userProfile },
  },
  $internalUserPagination: {
    model: () => PaginatedList<InternalUserProfile>,
    unwrap: 'data',
    shape: { 'list.*': () => InternalUserProfile },
  },
})
@Injectable({
  providedIn: 'root',
})
export class ProfileService extends BaseCrudService<userProfile> {
  loadMyPresenceInquiriesPaginated(paginationParams: PaginationParams, arg1: any) {
    throw new Error('Method not implemented.');
  }
  override serviceName: string = 'ProfileService';

  @CastResponse(() => userProfile)
  getCurrentUserProfile(): Observable<userProfile> {
    return this.http.get<userProfile>(`${this.getUrlSegment()}/GetCurrentUserProfileAsync`, {
      withCredentials: true,
    });
  }

  updateUserProfileData(UpdatedObject: userProfile): Observable<userProfile> {
    return this.http.put<userProfile>(`${this.getUrlSegment()}`, UpdatedObject, {
      withCredentials: true,
    });
  }

  changePassword(data: any): Observable<ChangePasswordResponse> {
    return this.http.post<ChangePasswordResponse>(`${this.getUrlSegment()}/change-password`, data, {
      withCredentials: true,
    });
  }

  override getUrlSegment(): string {
    return this.urlService.URLS.UserProfile;
  }

  @CastResponse(undefined, { fallback: '$pagination' })
  loadExternalUsersPaginated(
    paginationParams?: PaginationParams,
    filterOptions?: OptionsContract | undefined
  ): Observable<PaginatedList<userProfile>> {
    const httpParams = new HttpParams({
      fromObject: paginationParams as unknown as never,
    });
    filterOptions = genericDateOnlyConvertor(filterOptions);
    return this.http
      .post<PaginatedListResponseData<userProfile>>(
        this.getUrlSegment() + '/external-users',
        filterOptions || {},
        {
          params: httpParams,
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => ({
          list: response.data.list as userProfile[],
          paginationInfo: response.data.paginationInfo,
        }))
      )
      .pipe(
        catchError((err) => {
          throw err;
        })
      );
  }
  @CastResponse(undefined, { fallback: '$internalUserPagination' })
  loadInternalUsersPaginated(
    paginationParams?: PaginationParams,
    filterOptions?: OptionsContract | undefined
  ): Observable<PaginatedList<InternalUserProfile>> {
    const httpParams = new HttpParams({
      fromObject: paginationParams as unknown as never,
    });
    filterOptions = genericDateOnlyConvertor(filterOptions);
    return this.http
      .post<PaginatedListResponseData<InternalUserProfile>>(
        this.getUrlSegment() + '/internal-users',
        filterOptions || {},
        {
          params: httpParams,
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => ({
          list: response.data.list as InternalUserProfile[],
          paginationInfo: response.data.paginationInfo,
        }))
      )
      .pipe(
        catchError((err) => {
          throw err;
        })
      );
  }

  @CastResponse(undefined, { fallback: '$default' })
  getUsersByRoleIds(roleIds: string[]): Observable<userProfile[]> {
    const params = new HttpParams({
      fromObject: { roleIds },
    });

    return this.http
      .get<userProfile[]>(`${this.getUrlSegment()}/users-by-role-ids`, {
        params,
        withCredentials: true,
      })
      .pipe(map((res: any) => res.data as userProfile[]));
  }

  @CastResponse(undefined, { fallback: '$default' })
  getEmployeeUsers(excludedUserId: string): Observable<EmployeeUser[]> {
    const body = {
      ExcludedUserId: excludedUserId,
    };
    return this.http
      .post<any>(`${this.getUrlSegment()}/employees/list`, body, { withCredentials: true })
      .pipe(map((res) => res.data as EmployeeUser[]));
  }
}
