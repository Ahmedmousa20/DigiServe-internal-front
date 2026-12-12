import { Injectable } from '@angular/core';
import { BaseCrudService } from '@/abstracts/base-crud-service';

import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { Observable, of, switchMap } from 'rxjs';
import { WorkshopModificationSummaryReadModel } from '@/models/services/workshops/modification/readModels/workshop-modification-summary-read-model.ts';
import { GatheringModificationSummaryReadModel } from '@/models/services/gathering/modification/gathering-modification-summary-read-model';

@CastResponseContainer({
  $default: {
    model: () => GatheringModificationSummaryReadModel,
  },
  $pagination: {
    model: () => PaginatedList<GatheringModificationSummaryReadModel>,
    unwrap: 'data',
    shape: { 'list.*': () => GatheringModificationSummaryReadModel },
  },
})
@Injectable({
  providedIn: 'root',
})
export class GatheringModificationSummaryService extends BaseCrudService<GatheringModificationSummaryReadModel> {
  override serviceName: string = 'GatheringModificationSummaryService';

  override getUrlSegment(): string {
    // must exist in your UrlService mapping
    return this.urlService.URLS.GATHERING_MODIFICATION_SUMMARY;
  }
  /**
   * Retrieves a gathering modification summary by gathering ID.
   * Example endpoint: /api/gathering-modification/{id}/summary
   */
  @CastResponse()
  getSummaryByWorkshopId(requestNumber: string): Observable<GatheringModificationSummaryReadModel > {
    return this.http
      .get<any>(`${this.getUrlSegment()}/summary/${requestNumber}`, {
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<GatheringModificationSummaryReadModel>) => {
          const data = (response as any)?.data ?? response;
          return of(data as GatheringModificationSummaryReadModel);
        })
      );
  }
}
