import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ReadSpeakerModel } from '@/models/features/accounts/speakers/read-models/read-speaker-model';
import { SingleResponseData } from '@/models/shared/response/single-response-data';
import { Injectable } from '@angular/core';
import { CastResponse } from 'cast-response';
import { map, Observable, of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SpeakerService extends BaseCrudService<any> {
  override serviceName: string = 'SpeakerService';

  override getUrlSegment(): string {
    return this.urlService.URLS.SPEAKERS;
  }

  previewByLinkedAccountId(linkedAccountId: number): Observable<ReadSpeakerModel> {
    return this.http
      .get<
        SingleResponseData<ReadSpeakerModel>
      >(`${this.getUrlSegment()}/preview/${linkedAccountId}`, { withCredentials: true })
      .pipe(map((r) => r.data));
  }
}
