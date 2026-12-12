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
import { Forum } from '@/models/features/summit/forum/forum';

@CastResponseContainer({
  $default: {
    model: () => Forum,
  },
  $pagination: {
    model: () => PaginatedList<Forum>,
    unwrap: 'data',
    shape: { 'list.*': () => Forum },
  },
})
@Injectable({
  providedIn: 'root',
})
export class ForumService extends BaseCrudService<Forum> {
  serviceName = 'ForumService';
  override getUrlSegment(): string {
    return this.urlService.URLS.FORUM;
  }
  @CastResponse()
  @HasInterception
  getDetailsByRequestNumber(requestNumber: string): Observable<Forum> {
    return this.http
      .get<
        ResponseData<Forum>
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
  getByRequestNumber(requestNumber: string): Observable<Forum> {
    return this.http
      .get<
        ResponseData<Forum>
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
  updateForumInternal(
    @InterceptParam() model: Forum
  ): Observable<Forum> {
    return this.http.put<Forum>(
      this.getUrlSegment() + '/forum-internal',
      model,
      {
        withCredentials: true,
      }
    );
  }

  @CastResponse()
  @HasInterception
  getDetailsById(id: number): Observable<Forum> {
    return this.http
      .get<
        ResponseData<Forum>
      >(this.getUrlSegment() + '/getDetailsById/' + id, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}
