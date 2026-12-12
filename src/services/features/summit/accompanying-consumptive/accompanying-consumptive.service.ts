import { Injectable } from '@angular/core';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ResponseData } from '@/models/shared/response/response-data';
import {
  CastResponse,
  CastResponseContainer,
  HasInterception,
  InterceptParam,
} from 'cast-response';
import { Observable, map, catchError } from 'rxjs';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { AccompanyingConsumptive } from '@/models/features/summit/accompanying-consumptive/accompanying-consumptive';

@CastResponseContainer({
  $default: {
    model: () => AccompanyingConsumptive,
  },
  $pagination: {
    model: () => PaginatedList<AccompanyingConsumptive>,
    unwrap: 'data',
    shape: { 'list.*': () => AccompanyingConsumptive },
  },
})
@Injectable({
  providedIn: 'root',
})
export class AccompanyingConsumptiveService extends BaseCrudService<AccompanyingConsumptive> {
  serviceName = 'AccompanyingConsumptiveService';
  override getUrlSegment(): string {
    return this.urlService.URLS.ACCOMPANYING_CONSUMPTIVE;
  }
  @CastResponse()
  @HasInterception
  getDetailsByRequestNumber(requestNumber: string): Observable<AccompanyingConsumptive> {
    return this.http
      .get<
        ResponseData<AccompanyingConsumptive>
      >(this.getUrlSegment() + '/details/' + requestNumber, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }

  @CastResponse()
  @HasInterception
  getByRequestNumber(requestNumber: string): Observable<AccompanyingConsumptive> {
    return this.http
      .get<
        ResponseData<AccompanyingConsumptive>
      >(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }

  @CastResponse()
  @HasInterception
  updateAccompanyingConsumptiveInternal(
    @InterceptParam() model: AccompanyingConsumptive
  ): Observable<AccompanyingConsumptive> {
    return this.http.put<AccompanyingConsumptive>(
      this.getUrlSegment() + '/accompanying-consumptive-internal',
      model,
      {
        withCredentials: true,
      }
    );
  }

  @CastResponse()
  @HasInterception
  getDetailsById(id: number): Observable<AccompanyingConsumptive> {
    return this.http
      .get<
        ResponseData<AccompanyingConsumptive>
      >(this.getUrlSegment() + '/getDetailsById/' + id, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}
