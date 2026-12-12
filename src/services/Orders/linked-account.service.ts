import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { map, Observable, of, switchMap } from 'rxjs';
import { LinkedAccount } from '../../shared/models/features/orders/linked-account/linked-account ';
import { PaginatedList } from '../../shared/models/shared/response/paginated-list';
import { BaseCrudService } from '../../core/abstracts/base-crud-service';
import { LinkedAccountUserProfile } from '@/models/features/orders/linked-account/linked-account-user-profile/linked-account-user-profile';
import { ResponseData } from '@/models/shared/response/response-data';
import { LINKED_ACCOUNT_REQUEST_STATUS } from '@/enums/linked-account-status';
import { ProfileData } from '@/models/features/orders/linked-account/profileData';
import { SingleResponseData } from '@/models/shared/response/single-response-data';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedListResponseData } from '@/models/shared/response/paginated-list-response-data';
import { OptionsContract } from '@/contracts/options-contract';
import { genericDateOnlyConvertor } from '@/utils/general-helper';

@CastResponseContainer({
  $default: {
    model: () => LinkedAccount,
  },
  $pagination: {
    model: () => PaginatedList<LinkedAccount>,
    unwrap: 'data',
    shape: { 'list.*': () => LinkedAccount },
  },
})
@Injectable({
  providedIn: 'root',
})
export class LinkedAccountService extends BaseCrudService<LinkedAccount> {
  override serviceName: string = 'LinkedAccountService';

  override getUrlSegment(): string {
    return this.urlService.URLS.LINKED_ACCOUNT;
  }

  /**
   * Linked accounts list with its filters - used by the admin list and the linked accounts
   * management page (EF/LINQ endpoint that replaced the stored procedure).
   */
  @CastResponse(undefined, { fallback: '$pagination' })
  loadLinkedAccountsPaginated(
    paginationParams?: PaginationParams,
    filterOptions?: OptionsContract | undefined
  ): Observable<PaginatedList<LinkedAccount>> {
    const httpParams = new HttpParams({
      fromObject: paginationParams as unknown as never,
    });
    filterOptions = genericDateOnlyConvertor(filterOptions);
    return this.http
      .post<PaginatedListResponseData<LinkedAccount>>(
        this.getUrlSegment() + '/admin-paging',
        filterOptions || {},
        {
          params: httpParams,
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => ({
          list: response.data.list as LinkedAccount[],
          paginationInfo: response.data.paginationInfo,
        }))
      );
  }

  updateStatus(linkedAccountId: number, status: LINKED_ACCOUNT_REQUEST_STATUS): Observable<any> {
    const params = new HttpParams()
      .set('LinkedAccountId', String(linkedAccountId))
      .set('StatusId', String(status));

    return this.http.put<any>(`${this.getUrlSegment()}/linkedaccountstatus`, null, {
      params,
    });
  }

  getLinkedAccountUserProfile(userProfileId: number) {
    return this.http.get<ResponseData<LinkedAccountUserProfile>>(
      `${this.getUrlSegment()}/linkedaccountuserprofile/${userProfileId}`
    );
  }
  getEntityAccountDetails(linkedAccountId: number) {
    return this.http.get<ResponseData<any>>(
      `${this.getUrlSegment()}/entity-account-details/${linkedAccountId}`
    );
  }
  getProfileData(id: number): Observable<ProfileData> {
    return this.http
      .get<SingleResponseData<ProfileData>>(this.getUrlSegment() + '/GetProfileData/' + id, {
        withCredentials: true,
      })
      .pipe(
        switchMap((response: SingleResponseData<ProfileData>) => {
          return of(response.data);
        })
      );
  }
}
