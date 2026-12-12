import { InternshipModificationSummaryReadModel } from '@/models/services/internships/modification/read-models/internship-modification-summary-read-model.ts';
import { Injectable } from '@angular/core';
import { BaseCrudService } from '@/abstracts/base-crud-service';

import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { Observable, of, switchMap } from 'rxjs';
import { updateInternalEmployee } from '@/models/services/workshops/new/updateInternalEmployee';
import { UpdateServiceModel } from '@/models/shared/write-models/update/update-model';

type ApiEnvelope<T> = { status?: number; message?: string; data?: T };

@CastResponseContainer({
  $default: {
    model: () => InternshipModificationSummaryReadModel,
  },
  $pagination: {
    model: () => PaginatedList<InternshipModificationSummaryReadModel>,
    unwrap: 'data',
    shape: { 'list.*': () => InternshipModificationSummaryReadModel },
  },
})
@Injectable({
  providedIn: 'root',
})
export class InternshipModificationService extends BaseCrudService<InternshipModificationSummaryReadModel> {
  override serviceName: string = 'InternshipModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.INTERNSHIP_MODIFICATION;
  }

  @CastResponse()
  getSummaryByRequestNumber(requestNumber: string): Observable<InternshipModificationSummaryReadModel> {
    return this.http
      .get<any>(`${this.getUrlSegment()}/summary/${requestNumber}`, {
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<InternshipModificationSummaryReadModel>) => {
          const data = (response as any)?.data ?? response;
          return of(data as InternshipModificationSummaryReadModel);
        })
      );
  }

  @CastResponse()
  updateInternalEmployee(model: UpdateServiceModel): Observable<any> {
    return this.http.put<any>(
      `${this.getUrlSegment()}/Internal`,
      model
    );
  }
}

