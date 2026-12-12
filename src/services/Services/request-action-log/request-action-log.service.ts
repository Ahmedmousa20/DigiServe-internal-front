import { BaseCrudService } from '@/abstracts/base-crud-service';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';
import { catchError, filter, map, Observable } from 'rxjs';
import { RequestActionLogFilter } from '@/models/services/request-action-log/request-action-log.filter';
import { OptionsContract } from '@/contracts/options-contract';
import { PaginationParams } from '@/models/shared/pagination-params';
import { userProfile } from '@/models/features/Login/Profile';
import { PaginatedListResponseData } from '@/models/shared/response/paginated-list-response-data';

@CastResponseContainer({
  $default: { model: () => RequestActionLog },
  $pagination: {
    model: () => PaginatedList<RequestActionLog>,
    unwrap: 'data',
    shape: { 'list.*': () => RequestActionLog },
  },
})
@Injectable({ providedIn: 'root' })
export class RequestActionLogService extends BaseCrudService<RequestActionLog> {
  serviceName: string = 'RequestActionLogService';

  getUrlSegment(): string {
    return this.urlService.URLS.REQUEST_ACTION_LOG;
  }

  getRequestActionLogPagination(
    paginationParams?: PaginationParams,
    filterOptions?: OptionsContract | undefined
  ): Observable<PaginatedList<RequestActionLog>> {
    const httpParams = new HttpParams({
      fromObject: paginationParams as unknown as never,
    });
    return this.http
      .post<PaginatedListResponseData<RequestActionLog>>(
        `${this.getUrlSegment()}/pagination`,
        filterOptions || {},
        {
          params: httpParams,
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => ({
          list: response.data.list as RequestActionLog[],
          paginationInfo: response.data.paginationInfo,
        }))
      )
      .pipe(
        catchError((err) => {
          throw err;
        })
      );
  }

  getLastLogByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<any>(`${this.getUrlSegment()}/LastLogByRequestNumber/${requestNumber}`, {
        withCredentials: true,
      })
      .pipe(
        catchError((err) => {
          throw err;
        })
      );
  }
}
