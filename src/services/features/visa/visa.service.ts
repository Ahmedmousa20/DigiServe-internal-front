import { Visa } from '@/models/features/visa/visa';
import { VisaDetails } from '@/models/features/visa/visa-details';
import { VisaInterceptor } from '@/model-interceptors/visa/visa.interceptor';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { CastResponse, CastResponseContainer, HasInterception } from 'cast-response';
import { Injectable } from '@angular/core';
import { ResponseData } from '@/models/shared/response/response-data';
import { Observable, map, catchError } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => Visa,
  },
  $pagination: {
    model: () => PaginatedList<Visa>,
    unwrap: 'data',
    shape: { 'list.*': () => Visa },
  },
})
@Injectable({
  providedIn: 'root',
})
export class VisaService extends BaseCrudService<Visa> {
  override serviceName: string = 'VisaService';

  override getUrlSegment(): string {
    return this.urlService.URLS.VISA;
  }

  setVisibility(requestNumber: string, visible: boolean): Observable<any> {
    return this.http
      .put<any>(
        `${this.getUrlSegment()}/${encodeURIComponent(requestNumber)}/visibility/${visible}`,
        {},
        { withCredentials: true }
      )
      .pipe(
        map((response) => response?.data ?? response),
        catchError((err) => {
          throw err;
        })
      );
  }

  @CastResponse(() => VisaDetails)
  @HasInterception
  getVisaDetailsByRequestNumber(requestNumber: string, fkServiceId: number): Observable<VisaDetails> {
    return this.http
      .get<ResponseData<VisaDetails>>(`${this.getUrlSegment()}/details/${requestNumber}`, {
        params: {
          fkServiceId: fkServiceId.toString(),
        },
        withCredentials: true,
      })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}