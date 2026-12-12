
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { AccompanyingConsumptiveModification } from '@/models/features/summit/accompanying-consumptive/accompanying-consumptive-modification';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponseContainer, HasInterception } from 'cast-response';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => AccompanyingConsumptiveModification,
  },
  $pagination: {
    model: () => PaginatedList<AccompanyingConsumptiveModification>,
    unwrap: 'data',
    shape: { 'list.*': () => AccompanyingConsumptiveModification },
  },
})
@Injectable({
  providedIn: 'root',
})
export class AccompanyingConsumptiveModificationService extends BaseCrudService<AccompanyingConsumptiveModification> {
  override serviceName: string = 'AccompanyingConsumptiveModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.ACCOMPANYING_CONSUMPTIVE_MODIFICATION;
  }

  // ===================== UPDATE =====================

  @HasInterception
  updateAccompanyingConsumptiveModificationInternal(
    dto: AccompanyingConsumptiveModification
  ): Observable<AccompanyingConsumptiveModification> {
    return this.http
      .put<AccompanyingConsumptiveModification>(this.getUrlSegment() + '/ConsumptiveInternal', dto, {
        withCredentials: true,
      })
      .pipe(
        map((response) => response),
        catchError((err) => {
          throw err;
        })
      );
  }

  getAccompanyingConsumptiveModificationByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<ResponseData<any>>(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  getAccompanyingConsumptiveModificationDetailsByRequestNumber(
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

  // getConsumptiveDetailsByRequestNumber(
  //   requestNumber: string
  // ): Observable<Consumptive> {
  //   return this.http
  //     .get<ResponseData<Consumptive>>(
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
