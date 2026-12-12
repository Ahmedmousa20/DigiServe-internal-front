import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { UrlService } from '@/services/url.service';
import { EnumValue } from '@/models/features/setting/enumValue';
import { APPLICATION_PROCESS_ENUM } from '@/enums/application_process_enum';

@Injectable({ providedIn: 'root' })
export class EnumService {
  constructor(
    private http: HttpClient,
    private urlService: UrlService
  ) {}

  getUrlSegment(): string {
    return this.urlService.URLS.ENUM_VALUE;
  }

  getProcessOptions(): Observable<EnumValue[]> {
    const url = this.getUrlSegment();

    const allowedIds = [
      APPLICATION_PROCESS_ENUM.NEW,
      APPLICATION_PROCESS_ENUM.MODIFICATION_REQUEST,
      APPLICATION_PROCESS_ENUM.CANCELLATION_REQUEST,
      APPLICATION_PROCESS_ENUM.VISA_REQUEST,
    ];

    return this.http
      .get<any>(url)
      .pipe(map((res: any) => res.data.filter((x: EnumValue) => allowedIds.includes(x.id!))));
  }
}
