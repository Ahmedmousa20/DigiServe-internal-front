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
import { Consumptive } from '@/models/features/exhibition/consumptive/consumptive';

@CastResponseContainer({
  $default: {
    model: () => Consumptive,
  },
  $pagination: {
    model: () => PaginatedList<Consumptive>,
    unwrap: 'data',
    shape: { 'list.*': () => Consumptive },
  },
})
@Injectable({
  providedIn: 'root',
})
export class ConsumptiveService extends BaseCrudService<Consumptive> {
  serviceName = 'ConsumptiveService';
  override getUrlSegment(): string {
    return this.urlService.URLS.CONSUMPTIVE;
  }
  @CastResponse()
  @HasInterception
  getDetailsByRequestNumber(requestNumber: string): Observable<Consumptive> {
    return this.http
      .get<
        ResponseData<Consumptive>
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
  getByRequestNumber(requestNumber: string): Observable<Consumptive> {
    return this.http
      .get<
        ResponseData<Consumptive>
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
  updateConsumptiveInternal(@InterceptParam() model: Consumptive): Observable<Consumptive> {
    return this.http.put<Consumptive>(this.getUrlSegment() + '/ConsumptiveInternal', model, {
      withCredentials: true,
    });
  }

  @CastResponse()
  @HasInterception
  getDetailsById(id: number): Observable<Consumptive> {
    return this.http
      .get<
        ResponseData<Consumptive>
      >(this.getUrlSegment() + '/getDetailsById/' + id, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}
