import { BaseCrudService } from '@/abstracts/base-crud-service';
import { LectureModificationSummaryReadModel } from '@/models/services/lecture/modification/lecture-modification-summary-read-model';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';

import { CastResponse, CastResponseContainer } from 'cast-response';
import { Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => LectureModificationSummaryReadModel,
  },
  $pagination: {
    model: () => PaginatedList<LectureModificationSummaryReadModel>,
    unwrap: 'data',
    shape: { 'list.*': () => LectureModificationSummaryReadModel },
  },
})
@Injectable({
  providedIn: 'root',
})
export class LectureModificationSummaryService extends BaseCrudService<LectureModificationSummaryReadModel> {
  override serviceName: string = 'LectureModificationSummaryService';

  override getUrlSegment(): string {
    // must exist in your UrlService mapping
    return this.urlService.URLS.LECTURE_MODIFICATION_SUMMARY;
  }
  /**
   * Retrieves a lecture modification summary by lecture ID.
   * Example endpoint: /api/lecture-modification/{id}/summary
   */
  @CastResponse()
  getSummaryByLectureId(requestNumber: string): Observable<LectureModificationSummaryReadModel> {
    return this.http
      .get<any>(`${this.getUrlSegment()}/summary/${requestNumber}`, {
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<LectureModificationSummaryReadModel>) => {
          const data = (response as any)?.data ?? response;
          return of(data as LectureModificationSummaryReadModel);
        })
      );
  }
  @CastResponse()
  updateInternalEmployee(model: any): Observable<any> {
    return this.http.put<any>(`${this.getUrlSegment()}/updateInternal`, model);
  }
}
