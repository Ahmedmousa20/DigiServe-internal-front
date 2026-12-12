import { TakeDecision } from '../TakeDecision ';
import { Injectable } from '@angular/core';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { CastResponse, CastResponseContainer, InterceptParam } from 'cast-response';
import { Observable } from 'rxjs';

@CastResponseContainer({})
@Injectable({
  providedIn: 'root',
})
export class TakeDecisionService extends BaseCrudService<TakeDecision, number> {
  override serviceName: string = 'TakeDecisionService';

  override getUrlSegment(): string {
    return this.urlService.URLS.APPLICATION_INBOX_REQUEST;
  }


  @CastResponse()
  takeDecision(@InterceptParam() model: TakeDecision): Observable<TakeDecision> {
    return this.http.post<TakeDecision>(this.getUrlSegment() + '/decision', model, {
      withCredentials: true,
    });
  }
}
