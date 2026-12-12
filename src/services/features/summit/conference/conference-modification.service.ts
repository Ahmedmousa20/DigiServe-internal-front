import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ConferenceModification } from '@/models/features/summit/conference/conference-modification';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { Injectable } from '@angular/core';
import { CastResponseContainer, HasInterception } from 'cast-response';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => ConferenceModification,
  },
  $pagination: {
    model: () => PaginatedList<ConferenceModification>,
    unwrap: 'data',
    shape: { 'list.*': () => ConferenceModification },
  },
})
@Injectable({
  providedIn: 'root',
})
export class ConferenceModificationService extends BaseCrudService<ConferenceModification> {
  override serviceName: string = 'ConferenceModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.CONFERENCE_MODIFICATION;
  }

  // ===================== UPDATE =====================

  @HasInterception
  updateConferenceModificationInternal(
    dto: ConferenceModification
  ): Observable<ConferenceModification> {
    return this.http
      .put<ConferenceModification>(this.getUrlSegment() + '/ConferenceInternal', dto, {
        withCredentials: true,
      })
      .pipe(
        map((response) => response),
        catchError((err) => {
          throw err;
        })
      );
  }

  getConferenceModificationByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<ResponseData<any>>(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  getConferenceModificationDetailsByRequestNumber(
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
