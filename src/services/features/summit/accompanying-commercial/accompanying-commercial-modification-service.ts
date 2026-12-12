
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { CommercialModification } from '@/models/features/exhibition/commercial-modification/commercial-modifiction';
import { AccompanyingCommercialModification } from '@/models/features/summit/accompanying-commercial/accompanying-commercial-modification';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponseContainer, HasInterception } from 'cast-response';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => AccompanyingCommercialModification,
  },
  $pagination: {
    model: () => PaginatedList<AccompanyingCommercialModification>,
    unwrap: 'data',
    shape: { 'list.*': () => AccompanyingCommercialModification },
  },
})
@Injectable({
  providedIn: 'root',
})
export class AccompanyingCommercialModificationService extends BaseCrudService<AccompanyingCommercialModification> {
  override serviceName: string = 'AccompanyingCommercialModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.ACCOMPANYING_COMMERCIAL_MODIFICATION;
  }

  // ===================== UPDATE =====================

  @HasInterception
  updateAccompanyingCommercialModificationInternal(
    dto: AccompanyingCommercialModification
  ): Observable<AccompanyingCommercialModification> {
    return this.http
      .put<AccompanyingCommercialModification>(this.getUrlSegment() + '/CommercialInternal', dto, {
        withCredentials: true,
      })
      .pipe(
        map((response) => response),
        catchError((err) => {
          throw err;
        })
      );
  }

  getAccompanyingCommercialModificationByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<ResponseData<any>>(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  getAccompanyingCommercialModificationDetailsByRequestNumber(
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
