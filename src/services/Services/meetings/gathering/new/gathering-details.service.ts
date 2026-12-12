import { BaseCrudService } from '@/abstracts/base-crud-service';
import { gatheringDetailsReadModel } from '@/models/services/gathering/new/gathering-read-model';

import { Injectable } from '@angular/core';
import { CastResponse } from 'cast-response';
import { Observable, map } from 'rxjs';

type ApiEnvelope<T> = { status?: number; message?: string; data?: T };

@Injectable({ providedIn: 'root' })
export class gatheringDetailsService extends BaseCrudService<gatheringDetailsReadModel> {
  override serviceName = 'GatheringDetailsService';

  override getUrlSegment(): string {
    return this.urlService.URLS.GATHERING;
  }

  @CastResponse()
  getByRequestNumber(requestNumber: string): Observable<gatheringDetailsReadModel> {
    return this.http
      .get<ApiEnvelope<any>>(`${this.getUrlSegment()}/preview/${requestNumber}`, {
        withCredentials: true,
      })
      .pipe(map((res) => res?.data ?? res)) as any;
  }
}
