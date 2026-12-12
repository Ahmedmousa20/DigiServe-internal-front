import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { UrlService } from '@/services/url.service';
import { Status } from '@/models/status/Status';
import { LinkedAccountStatusOption } from '@/models/status/linked-account-status-option';
import { LINKED_ACCOUNT_STATUS_ENUM } from '@/enums/linked-account-enum';

@Injectable({ providedIn: 'root' })
export class StatusSplitedbycommaService {
  serviceName: string = 'StatusSplitedbycommaService';

  constructor(
    private http: HttpClient,
    private urlService: UrlService
  ) {}

  /**
   * Gets base API segment for this service.
   */
  getUrlSegment(): string {
    return this.urlService.URLS.STATUS_SPLITED_BY_COMMA;
  }

  /**
   * Fetches status options for given comma-separated status IDs.
   */
  getStatusOptions(statusIds: number[]): Observable<LinkedAccountStatusOption[]> {
    const payload = {
      isActive: true,
      statusIds: statusIds.join(','),
    };

    return this.http
      .post<{
        data: { list: Status[] };
        error: any;
      }>(`${this.getUrlSegment()}/get-with-ids-splited-by-comma`, payload)
      .pipe(
        map((res) =>
          res.data.list.map((status) => ({
            id: status.id,
            nameEn: status.name,
            nameAr: status.nameAr,
            value: status.id as LINKED_ACCOUNT_STATUS_ENUM,
          }))
        )
      );
  }
}
