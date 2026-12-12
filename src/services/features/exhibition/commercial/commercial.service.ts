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
import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { PaginatedList } from '@/models/shared/response/paginated-list';

@CastResponseContainer({
  $default: {
    model: () => Commercial,
  },
  $pagination: {
    model: () => PaginatedList<Commercial>,
    unwrap: 'data',
    shape: { 'list.*': () => Commercial },
  },
})
@Injectable({
  providedIn: 'root',
})
export class CommercialService extends BaseCrudService<Commercial> {
  serviceName = 'CommercialService';
  override getUrlSegment(): string {
    return this.urlService.URLS.COMMERCIAL;
  }
  @CastResponse()
  @HasInterception
  getDetailsByRequestNumber(requestNumber: string): Observable<Commercial> {
    return this.http
      .get<
        ResponseData<Commercial>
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
  getByRequestNumber(requestNumber: string): Observable<Commercial> {
    return this.http
      .get<
        ResponseData<Commercial>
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
  updateCommercialInternal(@InterceptParam() model: Commercial): Observable<Commercial> {
    return this.http.put<Commercial>(this.getUrlSegment() + '/commercialInternal', model, {
      withCredentials: true,
    });
  }

  @CastResponse()
  @HasInterception
  getDetailsById(id: number): Observable<Commercial> {
    return this.http
      .get<
        ResponseData<Commercial>
      >(this.getUrlSegment() + '/getDetailsById/' + id, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}
