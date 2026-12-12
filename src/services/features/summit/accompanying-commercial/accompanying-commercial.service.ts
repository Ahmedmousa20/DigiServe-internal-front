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
import { AccompanyingCommercial } from '@/models/features/summit/accompanying-commercial/accompanying-commercial';

@CastResponseContainer({
  $default: {
    model: () => AccompanyingCommercial,
  },
  $pagination: {
    model: () => PaginatedList<AccompanyingCommercial>,
    unwrap: 'data',
    shape: { 'list.*': () => AccompanyingCommercial },
  },
})
@Injectable({
  providedIn: 'root',
})
export class AccompanyingCommercialService extends BaseCrudService<AccompanyingCommercial> {
  serviceName = 'AccompanyingCommercialService';
  override getUrlSegment(): string {
    return this.urlService.URLS.ACCOMPANYING_COMMERCIAL;
  }
  @CastResponse()
  @HasInterception
  getDetailsByRequestNumber(requestNumber: string): Observable<AccompanyingCommercial> {
    return this.http
      .get<
        ResponseData<AccompanyingCommercial>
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
  getByRequestNumber(requestNumber: string): Observable<AccompanyingCommercial> {
    return this.http
      .get<
        ResponseData<AccompanyingCommercial>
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
  updateAccompanyingCommercialInternal(
    @InterceptParam() model: AccompanyingCommercial
  ): Observable<AccompanyingCommercial> {
    return this.http.put<AccompanyingCommercial>(
      this.getUrlSegment() + '/accompanying-commercial-internal',
      model,
      {
        withCredentials: true,
      }
    );
  }

  @CastResponse()
  @HasInterception
  getDetailsById(id: number): Observable<AccompanyingCommercial> {
    return this.http
      .get<
        ResponseData<AccompanyingCommercial>
      >(this.getUrlSegment() + '/getDetailsById/' + id, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}
