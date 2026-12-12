
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ConsumptiveModification } from '@/models/features/exhibition/consumptive-modification/consumptive-modification';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponseContainer, HasInterception } from 'cast-response';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => ConsumptiveModification,
  },
  $pagination: {
    model: () => PaginatedList<ConsumptiveModification>,
    unwrap: 'data',
    shape: { 'list.*': () => ConsumptiveModification },
  },
})
@Injectable({
  providedIn: 'root',
})
export class ConsumptiveModificationService extends BaseCrudService<ConsumptiveModification> {
  override serviceName: string = 'ConsumptiveModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.CONSUMPTIVE_MODIFICATION;
  }

  // ===================== UPDATE =====================

  @HasInterception
  updateConsumptiveModificationInternal(
    dto: ConsumptiveModification
  ): Observable<ConsumptiveModification> {
    return this.http
      .put<ConsumptiveModification>(this.getUrlSegment() + '/ConsumptiveInternal', dto, {
        withCredentials: true,
      })
      .pipe(
        map((response) => response),
        catchError((err) => {
          throw err;
        })
      );
  }

  getConsumptiveModificationByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<ResponseData<any>>(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  getConsumptiveModificationDetailsByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<
        ResponseData<any>
      >(this.getUrlSegment() + '/details/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  updateName(
    requestNumber: string,
    payload: { nameAr: string; nameEn?: string , shortName?: string}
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
