import { Injectable } from '@angular/core';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { Informative } from '@/models/features/exhibition/informative/informative';
import { ResponseData } from '@/models/shared/response/response-data';
import { CastResponse, HasInterception } from 'cast-response';
import { Observable, map, catchError } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class InformativeService extends BaseCrudService<Informative> {
  serviceName = 'InformativeService';
  override getUrlSegment(): string {
    return this.urlService.URLS.INFORMATIVE;
  }
  @CastResponse()
  @HasInterception
  getDetailsByRequestNumber(requestNumber: string): Observable<Informative> {
    return this.http
      .get<
        ResponseData<Informative>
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
  getByRequestNumber(requestNumber: string): Observable<Informative> {
    return this.http
      .get<
        ResponseData<Informative>
      >(this.getUrlSegment() + '/' + requestNumber, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
  @HasInterception
  updateInformativeInternal(dto: Informative): Observable<Informative> {
    return this.http
      .put<Informative>(this.getUrlSegment() + '/InformativeInternal', dto, {
        withCredentials: true,
      })
      .pipe(
        map((response) => response),
        catchError((err) => {
          throw err;
        })
      );
  }

  @CastResponse()
  @HasInterception
  getDetailsById(id: number): Observable<Informative> {
    return this.http
      .get<
        ResponseData<Informative>
      >(this.getUrlSegment() + '/getDetailsById/' + id, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }
}
