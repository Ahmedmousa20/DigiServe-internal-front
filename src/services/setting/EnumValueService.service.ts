import { inject, Injectable } from '@angular/core';
import { UrlService } from '../url.service';
import { Observable, of, switchMap } from 'rxjs';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { EnumValue } from '@/models/features/setting/enumValue';
import { HttpClient } from '@angular/common/http';
import { Enum_Main } from '@/enums/EnumMain/EnumMain';

@Injectable({
  providedIn: 'root',
})
export class EnumValueService {
  protected urlService = inject(UrlService);
  protected http = inject(HttpClient);

  GetAllEnumValue(enumMainId: number): Observable<EnumValue[]> {
    return this.http
      .get<ListResponseData<EnumValue>>(
        `${this.getUrlSegmentOfENUM_VALUES()}/GetEnumValueByFkEnumMain?FkEnumMain=${enumMainId}`,
        {
          withCredentials: true,
        }
      )
      .pipe(
        switchMap((response: ListResponseData<EnumValue>) => {
          return of(response.data);
        })
      );
  }

  getUrlSegmentOfENUM_VALUES(): string {
    return this.urlService.URLS.ENUM_VALUES;
  }
}
