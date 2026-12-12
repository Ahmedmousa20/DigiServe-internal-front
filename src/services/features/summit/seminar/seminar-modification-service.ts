
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { CommercialModification } from '@/models/features/exhibition/commercial-modification/commercial-modifiction';
import { SeminarModification } from '@/models/features/summit/seminar/seminar-modification';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponseContainer, HasInterception } from 'cast-response';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => SeminarModification,
  },
  $pagination: {
    model: () => PaginatedList<SeminarModification>,
    unwrap: 'data',
    shape: { 'list.*': () => SeminarModification },
  },
})
@Injectable({
  providedIn: 'root',
})
export class SeminarModificationService extends BaseCrudService<SeminarModification> {
  override serviceName: string = 'SeminarModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.SEMINAR_MODIFICATION;
  }

  // ===================== UPDATE =====================

  @HasInterception
  updateSeminarModificationInternal(
    dto: SeminarModification
  ): Observable<SeminarModification> {
    return this.http
      .put<SeminarModification>(this.getUrlSegment() + '/CommercialInternal', dto, {
        withCredentials: true,
      })
      .pipe(
        map((response) => response),
        catchError((err) => {
          throw err;
        })
      );
  }

  getSeminarModificationByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<ResponseData<any>>(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  getSeminarModificationDetailsByRequestNumber(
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
