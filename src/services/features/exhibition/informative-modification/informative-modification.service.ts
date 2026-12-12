import { BaseCrudService } from '@/abstracts/base-crud-service';
import { InformativeDateModel } from '@/models/features/exhibition/informative-modification/informative-date-model';
import { InformativeModification } from '@/models/features/exhibition/informative-modification/informative-modifiction';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { Injectable } from '@angular/core';
import { CastResponseContainer, HasInterception } from 'cast-response';
import { Observable, catchError, map, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => InformativeModification,
  },
  $pagination: {
    model: () => PaginatedList<InformativeModification>,
    unwrap: 'data',
    shape: { 'list.*': () => InformativeModification },
  },
})
@Injectable({
  providedIn: 'root',
})
export class InformativeModificationService extends BaseCrudService<InformativeModification> {
  override serviceName: string = 'InformativeModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.INFORMATIVE_MODIFICATION;
  }

    @HasInterception
    updateInformativeModificationInternal(
      dto: InformativeModification
    ): Observable<InformativeModification> {
      return this.http
        .put<InformativeModification>(this.getUrlSegment() + '/InformativeInternal', dto, {
          withCredentials: true,
        })
        .pipe(
          map((response) => response),
          catchError((err) => {
            throw err;
          })
        );
    }

    getInformativeModificationByRequestNumber(requestNumber: string): Observable<any> {
      return this.http
        .get<ResponseData<any>>(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
        .pipe(switchMap((response) => of(response.data)));
    }

    getInformativeModificationDetailsByRequestNumber(requestNumber: string): Observable<any> {
      return this.http
        .get<
          ResponseData<any>
        >(this.getUrlSegment() + '/details/' + requestNumber, { withCredentials: true })
        .pipe(switchMap((response) => of(response.data)));
    }

  /**
   * Update only the name fields (lightweight operation)
   * @param requestNumber - The request number to identify the record
   * @param payload - Object containing nameAr and nameEn
   */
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
}
