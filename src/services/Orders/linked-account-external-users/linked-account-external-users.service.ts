import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, map } from 'rxjs';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { LinkedAccountExternalUsers } from '@/models/features/orders/linked-account-external-users/linked-account-external-users';
import { PaginationParams } from '@/models/shared/pagination-params';
import { OptionsContract } from '@/contracts/options-contract';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { genericDateOnlyConvertor } from '@/utils/general-helper';
import { PaginatedListResponseData } from '@/models/shared/response/paginated-list-response-data';

@CastResponseContainer({
  $default: {
    model: () => LinkedAccountExternalUsers,
  },
  $pagination: {
    model: () => PaginatedList<LinkedAccountExternalUsers>,
    unwrap: 'data',
    shape: { 'list.*': () => LinkedAccountExternalUsers },
  },
})
@Injectable({
  providedIn: 'root',
})
export class LinkedAccountExternalUsersService extends BaseCrudService<LinkedAccountExternalUsers> {
  //  Declare and implement the abstract property
  override serviceName: string = 'LinkedAccountExternalUsersService';

  constructor(public override http: HttpClient) {
    //  If BaseCrudService has no constructor params, call super() only
    super();
  }

  override getUrlSegment(): string {
    return this.urlService.URLS.LINKED_ACCOUNT;
  }

  /**
   * Load paginated list of LinkedAccountExternalUsers with optional filters
   */
  @CastResponse(undefined, { fallback: '$pagination' })
  loadLinkedAccountExternalUsersPaginated(
    paginationParams?: PaginationParams,
    filterOptions?: OptionsContract | undefined | any
  ): Observable<PaginatedList<LinkedAccountExternalUsers>> {
    const httpParams = new HttpParams({
      fromObject: paginationParams as unknown as Record<string, string>,
    });

    filterOptions = genericDateOnlyConvertor(filterOptions);

    return this.http
      .post<PaginatedListResponseData<LinkedAccountExternalUsers>>(
        this.getUrlSegment() + '/getwithPaging',
        filterOptions || {},
        {
          params: httpParams,
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => ({
          list: response.data.list as LinkedAccountExternalUsers[],
          paginationInfo: response.data.paginationInfo,
        })),
        catchError((err) => {
          throw err;
        })
      );
  }

  @CastResponse()
toggleServiceSuspension(id: number): Observable<boolean> {
  return this.http.put<boolean>(
    `${this.getUrlSegment()}/toggle-service-suspension/${id}`,
    {},
    { withCredentials: true }
  );
}
}
