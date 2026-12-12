import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';
import { Observable } from 'rxjs';


import { ResponseData } from '@/models/shared/response/response-data';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ApplicantInboxRequestStatistics } from '@/models/home/applicant-inbox-request-statistics';

@CastResponseContainer({
  $default: {
    model: () => ApplicantInboxRequestStatistics,
  },
})
@Injectable({
  providedIn: 'root',
})
export class ApplicantInboxRequestStatisticsService extends BaseCrudService<ApplicantInboxRequestStatistics> {
  override serviceName: string = 'ApplicantInboxRequestStatisticsService';

  override getUrlSegment(): string {
    return this.urlService.URLS.APPLICANT_INBOX_REQUEST_STATISTICS;
  }

  /**
   * Fetches statistics from backend API with optional list of statusIds
   */
  getStatistics(
  statusIds: number[],
  linkedStatusId: number
): Observable<ResponseData<ApplicantInboxRequestStatistics>> {
  let params = new HttpParams();
  statusIds.forEach(id => (params = params.append('statusIds', id)));
  params = params.append('linkedStatusId', linkedStatusId.toString());

  return this.http.get<ResponseData<ApplicantInboxRequestStatistics>>(
    `${this.getUrlSegment()}/statistics`,
    { params }
  );
}

}
