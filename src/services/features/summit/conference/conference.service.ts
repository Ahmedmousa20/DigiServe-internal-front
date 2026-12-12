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
import { Conference } from '@/models/features/summit/conference/conference';

@CastResponseContainer({
  $default: {
    model: () => Conference,
  },
  $pagination: {
    model: () => PaginatedList<Conference>,
    unwrap: 'data',
    shape: { 'list.*': () => Conference },
  },
})
@Injectable({
  providedIn: 'root',
})
export class ConferenceService extends BaseCrudService<Conference> {
  serviceName = 'ConferenceService';
  override getUrlSegment(): string {
    return this.urlService.URLS.CONFERENCE;
  }
  @CastResponse()
  @HasInterception
  getDetailsByRequestNumber(requestNumber: string): Observable<Conference> {
    return this.http
      .get<
        ResponseData<Conference>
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
  getByRequestNumber(requestNumber: string): Observable<Conference> {
    return this.http
      .get<
        ResponseData<Conference>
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
  updateConferenceInternal(
    @InterceptParam() model: Conference
  ): Observable<Conference> {
    return this.http.put<Conference>(
      this.getUrlSegment() + '/conference-internal',
      model,
      {
        withCredentials: true,
      }
    );
  }

  @CastResponse()
  @HasInterception
  getDetailsById(id: number): Observable<Conference> {
    return this.http
      .get<
        ResponseData<Conference>
      >(this.getUrlSegment() + '/getDetailsById/' + id, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}
