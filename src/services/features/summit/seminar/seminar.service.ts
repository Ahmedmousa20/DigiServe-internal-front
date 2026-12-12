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
import { Seminar } from '@/models/features/summit/seminar/seminar';

@CastResponseContainer({
  $default: {
    model: () => Seminar,
  },
  $pagination: {
    model: () => PaginatedList<Seminar>,
    unwrap: 'data',
    shape: { 'list.*': () => Seminar },
  },
})
@Injectable({
  providedIn: 'root',
})
export class SeminarService extends BaseCrudService<Seminar> {
  serviceName = 'SeminarService';
  override getUrlSegment(): string {
    return this.urlService.URLS.SEMINAR;
  }
  @CastResponse()
  @HasInterception
  getDetailsByRequestNumber(requestNumber: string): Observable<Seminar> {
    return this.http
      .get<
        ResponseData<Seminar>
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
  getByRequestNumber(requestNumber: string): Observable<Seminar> {
    return this.http
      .get<
        ResponseData<Seminar>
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
  updateSeminarInternal(
    @InterceptParam() model: Seminar
  ): Observable<Seminar> {
    return this.http.put<Seminar>(
      this.getUrlSegment() + '/accompanying-commercial-internal',
      model,
      {
        withCredentials: true,
      }
    );
  }

  @CastResponse()
  @HasInterception
  getDetailsById(id: number): Observable<Seminar> {
    return this.http
      .get<
        ResponseData<Seminar>
      >(this.getUrlSegment() + '/getDetailsById/' + id, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}
