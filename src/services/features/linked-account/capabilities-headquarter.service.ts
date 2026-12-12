import { BaseCrudService } from '@/abstracts/base-crud-service';
import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { CapabilitiesHeadquarter } from '@/models/features/linked-accounts/capabilities-headquarter';
import { LocationAccountDetailsModel } from '@/models/features/linked-accounts/location-account-details';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { ResponseData } from '@/models/shared/response/response-data';
import { Injectable } from '@angular/core';
import { CastResponse, CastResponseContainer, HasInterception } from 'cast-response';
import { Observable, map, catchError } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => CapabilitiesHeadquarter,
  },
  $pagination: {
    model: () => PaginatedList<CapabilitiesHeadquarter>,
    unwrap: 'data',
    shape: { 'list.*': () => CapabilitiesHeadquarter },
  },
})
@Injectable({
  providedIn: 'root',
})
export class CapabilitiesHeadquarterService extends BaseCrudService<CapabilitiesHeadquarter> {
  serviceName = 'CapabilitiesHeadquarterService';
  override getUrlSegment(): string {
    return this.urlService.URLS.CAPABILITIES_HEADQUARTER;
  }

  @CastResponse()
  @HasInterception
  getByLinkedAccountId(linkedAccountId: number): Observable<CapabilitiesHeadquarter> {
    return this.http
      .get<
        ResponseData<CapabilitiesHeadquarter>
      >(this.getUrlSegment() + '/GetByLinkedAccountId/' + linkedAccountId, { withCredentials: true })
      .pipe(
        map((response) => response.data),
        catchError((err) => {
          throw err;
        })
      );
  }

  /**
   * بيانات الحساب و بيانات المقر الخاصة بموقع الفعالية
   * GET capabilities-headquarters/GetLocationDataById/{id}
   */
  getLocationDataById(id: number): Observable<LocationAccountDetailsModel> {
    return this.http
      .get<any>(this.getUrlSegment() + '/GetLocationDataById/' + id, { withCredentials: true })
      .pipe(
        // الاستجابة ملفوفة مرتين على الباك اند: ApiResponse.data ثم ApiResponse<T>.data
        map((response) => (response?.data?.data ?? response?.data) as LocationAccountDetailsModel),
        catchError((err) => {
          throw err;
        })
      );
  }
}
