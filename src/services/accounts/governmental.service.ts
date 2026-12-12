import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ReadGovernmentalModel } from '@/models/features/accounts/governmentals/read-models/read-government-model';
import { SingleResponseData } from '@/models/shared/response/single-response-data';
import { Injectable } from '@angular/core';
import { map, Observable, of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GovernmentalService extends BaseCrudService<any> {
  override serviceName: string = 'GovernmentalService';

  override getUrlSegment(): string {
    return this.urlService.URLS.GOVERNMENTAL;
  }

  previewByLinkedAccountId(linkedAccountId: number): Observable<ReadGovernmentalModel> {
    return this.http
      .get<
        SingleResponseData<ReadGovernmentalModel>
      >(`${this.getUrlSegment()}/preview/${linkedAccountId}`, { withCredentials: true })
      .pipe(map((r) => r.data));
  }
}
