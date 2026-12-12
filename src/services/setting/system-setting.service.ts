import { BaseCrudService } from '@/abstracts/base-crud-service';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';
import { Observable, switchMap, of } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => SystemSetting,
  },
  $pagination: {
    model: () => PaginatedList<SystemSetting>,
    unwrap: 'data',
    shape: { 'list.*': () => SystemSetting },
  },
})
@Injectable({
  providedIn: 'root',
})
export class SystemSettingService extends BaseCrudService<SystemSetting> {
  override serviceName: string = 'SystemSettingService';

  override getUrlSegment(): string {
    return this.urlService.URLS.SYSTEM_SETTINGS;
  }

  getSystemSettingsByTypeId(typeId: any): Observable<SystemSetting[]> {
    return this.http
      .get<ListResponseData<SystemSetting>>(this.getUrlSegment() + '/by-type' + '/' + typeId, {
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<SystemSetting>) => {
          return of(response.data);
        })
      );
  }
}
