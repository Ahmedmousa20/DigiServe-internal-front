import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CastResponse, CastResponseContainer, HasInterception } from 'cast-response';

import { BaseCrudService } from '@/abstracts/base-crud-service';
import { SingleResponseData } from '@/models/shared/response/single-response-data';
import { Observable } from 'rxjs';
import { UpdateMeetingModification } from '@/models/services/workshops/modification/writeModels/update-workshop-modification-model';


@CastResponseContainer({
  $default: {
    model: () => UpdateMeetingModification,
  },
})
@Injectable({
  providedIn: 'root',
})
export class GatheringModificationUpdateService extends BaseCrudService<UpdateMeetingModification> {
  override serviceName: string = 'GatheringModificationUpdateService';

  override getUrlSegment(): string {
    return this.urlService.URLS.GATHERING_MODIFICATION;
  }

  /** PUT update modification */
  @CastResponse()
  @HasInterception
  updateGatheringModification(
    id: number,
    request: Partial<UpdateMeetingModification>
  ): Observable<any> {
    const params = new HttpParams().set('id', id);

    const { id: _ignore, $$__service_name__$$, ...body } = request as any;

    return this.http.put<any>(`${this.getUrlSegment()}/internal`, body, { params });
  }
}
