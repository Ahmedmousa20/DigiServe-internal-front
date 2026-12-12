import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { catchError, map, Observable, of, switchMap } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ApplicationInboxRequestFilter } from '@/models/features/applicationInboxRequest/applicationInboxRequest-filter';
import { PaginationParams } from '@/models/shared/pagination-params';
import { LocationRequestModel } from '@/models/features/applicationInboxRequest/location-request';
import { LocationRequestsFilter } from '@/models/features/applicationInboxRequest/location-requests-filter';
import { PaginationInfo } from '@/models/shared/response/pagination-info';

@CastResponseContainer({
  $default: {
    model: () => ApplicationInboxRequest,
  },
  $pagination: {
    model: () => PaginatedList<ApplicationInboxRequest>,
    unwrap: 'data',
    shape: { 'list.*': () => ApplicationInboxRequest },
  },
})
@Injectable({
  providedIn: 'root',
})
export class ApplicationInboxRequestService extends BaseCrudService<ApplicationInboxRequest> {
  override serviceName: string = 'ApplicationInboxRequestService';

  override getUrlSegment(): string {
    return this.urlService.URLS.APPLICATION_INBOX_REQUEST;
  }

  @CastResponse(undefined)
  loadMyInboxPaginated(
    paginationParams: PaginationParams = new PaginationParams(),
    filterOptions: ApplicationInboxRequestFilter = new ApplicationInboxRequestFilter()
  ): Observable<PaginatedList<ApplicationInboxRequest>> {
    const httpParams = new HttpParams({
      fromObject: paginationParams as unknown as Record<string, string>,
    });
    return this.http
      .post<any>(`${this.getUrlSegment()}/my-inbox`, filterOptions || {}, {
        params: httpParams,
        withCredentials: true,
      })
      .pipe(
        map((response) => {
          const payload = response?.data ?? response;

          return {
            list: (payload.list ?? []) as ApplicationInboxRequest[],
            paginationInfo: payload.paginationInfo ?? null,
          };
        }),
        catchError((err) => {
          console.error('Inbox load error', err);
          throw err;
        })
      );
  }

  pick(requestNumber: string): Observable<any> {
    // endpoint: PUT {requestNumber}/pick
    return this.http
      .put<any>(
        `${this.getUrlSegment()}/${encodeURIComponent(requestNumber)}/pick`,
        {},
        {
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => response?.data ?? response),
        catchError((err) => {
          console.error('Pick request error', err);
          throw err;
        })
      );
  }

  assignResonsible(requestNumber: string, responsiblePersonId: string): Observable<any> {
    return this.http
      .put<any>(
        `${this.getUrlSegment()}/${encodeURIComponent(requestNumber)}/pick/${encodeURIComponent(responsiblePersonId)}`,
        {},
        {
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => response?.data ?? response),
        catchError((err) => {
          console.error('Pick request error', err);
          throw err;
        })
      );
  }

  getInboxAlertValues(
    requestNumber: string,
    serviceId: number
  ): Observable<any> {
    return this.http
      .get<any>(
        `${this.getUrlSegment()}/get-inbox-alert-values/${encodeURIComponent(requestNumber)}/${serviceId}`,
        {
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => response?.data ?? response),
        catchError((err) => {
          console.error('Get inbox alert values error', err);
          throw err;
        })
      );
  }

  setVisibility(requestNumber: string, visible: boolean): Observable<any> {
    return this.http
      .put<any>(
        `${this.getUrlSegment()}/${encodeURIComponent(requestNumber)}/visibility/${visible}`,
        {},
        { withCredentials: true }
      )
      .pipe(
        map((response) => response?.data ?? response),
        catchError((err) => {
          throw err;
        })
      );
  }

  /**
   * سجل الطلبات الخاص بالمقر
   * POST ApplicationInboxRequest/location/{locationId}
   */
  getLocationRequests(
    locationId: number,
    paginationParams: PaginationParams = new PaginationParams(),
    filterOptions: LocationRequestsFilter = new LocationRequestsFilter()
  ): Observable<PaginatedList<LocationRequestModel>> {
    const httpParams = new HttpParams({
      fromObject: paginationParams as unknown as Record<string, string>,
    });
    return this.http
      .post<any>(`${this.getUrlSegment()}/location/${locationId}`, filterOptions || {}, {
        params: httpParams,
        withCredentials: true,
      })
      .pipe(
        map((response) => {
          const payload = response?.data ?? response;

          return {
            list: (payload?.list ?? []) as LocationRequestModel[],
            paginationInfo: (payload?.paginationInfo ?? new PaginationInfo()) as PaginationInfo,
          };
        }),
        catchError((err) => {
          console.error('Location requests load error', err);
          throw err;
        })
      );
  }
}
