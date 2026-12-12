
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { CommercialModification } from '@/models/features/exhibition/commercial-modification/commercial-modifiction';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponseContainer, HasInterception } from 'cast-response';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => CommercialModification,
  },
  $pagination: {
    model: () => PaginatedList<CommercialModification>,
    unwrap: 'data',
    shape: { 'list.*': () => CommercialModification },
  },
})
@Injectable({
  providedIn: 'root',
})
export class CommercialModificationService extends BaseCrudService<CommercialModification> {
  override serviceName: string = 'CommercialModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.COMMERCIAL_MODIFICATION;
  }

  // ===================== UPDATE =====================

  @HasInterception
  updateCommercialModificationInternal(
    dto: CommercialModification
  ): Observable<CommercialModification> {
    return this.http
      .put<CommercialModification>(this.getUrlSegment() + '/CommercialInternal', dto, {
        withCredentials: true,
      })
      .pipe(
        map((response) => response),
        catchError((err) => {
          throw err;
        })
      );
  }

  getCommercialModificationByRequestNumber(requestNumber: string): Observable<any> {
    return this.http
      .get<ResponseData<any>>(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(switchMap((response) => of(response.data)));
  }

  getCommercialModificationDetailsByRequestNumber(requestNumber: string): Observable<any> {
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
