import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ForumModification } from '@/models/features/summit/forum/forum-modification';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { Injectable } from '@angular/core';
import { CastResponseContainer, HasInterception } from 'cast-response';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => ForumModification,
  },
  $pagination: {
    model: () => PaginatedList<ForumModification>,
    unwrap: 'data',
    shape: { 'list.*': () => ForumModification },
  },
})
@Injectable({
  providedIn: 'root',
})
export class ForumModificationService extends BaseCrudService<ForumModification> {
  override serviceName: string = 'ForumModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.FORUM_MODIFICATION;
  }

  // ===================== UPDATE =====================

  @HasInterception
  updateForumModificationInternal(
    dto: ForumModification
  ): Observable<ForumModification> {
    return this.http
      .put<ForumModification>(this.getUrlSegment() + '/ForumInternal', dto, {
        withCredentials: true,
      })
      .pipe(
        map((response) => response),
        catchError((err) => {
          throw err;
        })
      );
  }

  getForumModificationByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<ResponseData<any>>(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  getForumModificationDetailsByRequestNumber(
    requestNumber: string
  ): Observable<any> {
    return this.http
      .get<
        ResponseData<any>
      >(this.getUrlSegment() + '/details/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  updateName(
    requestNumber: string,
    payload: { nameAr: string; nameEn?: string; shortName?: string }
  ): Observable<ResponseData<any>> {
    return this.http.patch<ResponseData<any>>(
      `${this.getUrlSegment()}/${requestNumber}/name`,
      payload
    );
  }

  updateDate(requestNumber: string, payload: any): Observable<ResponseData<any>> {
    return this.http.patch<ResponseData<any>>(
      `${this.getUrlSegment()}/${requestNumber}/date`,
      payload
    );
  }

  // getCommercialDetailsByRequestNumber(
  //   requestNumber: string
  // ): Observable<Commercial> {
  //   return this.http
  //     .get<ResponseData<Commercial>>(
  //       this.getUrlSegment() + '/details/' + requestNumber,
  //       { withCredentials: true }
  //     )
  //     .pipe(
  //       map(response => response.data),
  //       catchError(err => {
  //         throw err;
  //       })
  //     );
  // }
}
