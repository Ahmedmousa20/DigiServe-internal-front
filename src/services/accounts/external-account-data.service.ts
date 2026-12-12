import { BaseCrudService } from '@/abstracts/base-crud-service';
import { OptionsContract } from '@/contracts/options-contract';
import { ExternalAccountData } from '@/models/features/accounts/external-account-data/external-account-data';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { PaginatedListResponseData } from '@/models/shared/response/paginated-list-response-data';
import { ResponseData } from '@/models/shared/response/response-data';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ExternalAccountDataService extends BaseCrudService<ExternalAccountData> {
  serviceName: string = 'ExternalAccountDataService';

  getUrlSegment(): string {
    return this.urlService.URLS.EXTERNAL_ACCOUNT_DATA;
  }

  override loadPaginated(
    paginationParams?: PaginationParams,
    filterOptions?: OptionsContract | undefined
  ): Observable<PaginatedList<ExternalAccountData>> {
    return this.http
      .post<PaginatedListResponseData<ExternalAccountData>>(
        `${this.getUrlSegment()}/paging`,
        filterOptions || {},
        {
          params: new HttpParams({ fromObject: paginationParams as unknown as never }),
          withCredentials: true,
        }
      )
      .pipe(
        map((response) => ({
          list: (response.data.list ?? []).map((item) => this.toModel(item)),
          paginationInfo: response.data.paginationInfo,
        }))
      );
  }

  // The API rejects unknown members, so only the editable fields are sent.
  override update(model: ExternalAccountData): Observable<ExternalAccountData> {
    const payload = {
      id: model.id,
      userName: model.userName,
      nationalId: model.nationalId,
      phoneNumber: model.phoneNumber,
      email: model.email,
      fullNameAr: model.fullNameAr,
      fullNameEn: model.fullNameEn || null,
      nationalityId: model.nationalityId,
      attachmentDocId: model.attachmentDocId,
    };

    return this.http
      .put<ResponseData<ExternalAccountData>>(this.getUrlSegment(), payload, {
        withCredentials: true,
      })
      .pipe(map((response) => this.toModel(response.data)));
  }

  private toModel(item: ExternalAccountData): ExternalAccountData {
    return Object.assign(new ExternalAccountData(), item);
  }
}
