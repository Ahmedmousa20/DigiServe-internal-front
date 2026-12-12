import { BaseCrudService } from '@/abstracts/base-crud-service';
import { OptionsContract } from '@/contracts/options-contract';
import { Group } from '@/models/features/Economic/Group';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { PaginatedListResponseData } from '@/models/shared/response/paginated-list-response-data';
import { genericDateOnlyConvertor } from '@/utils/general-helper';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { catchError, map, Observable } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => Group,
  },
  $pagination: {
    model: () => PaginatedList<Group>,
    unwrap: 'data',
    shape: { 'list.*': () => Group },
  },
})
@Injectable({
  providedIn: 'root',
})
@Injectable({
  providedIn: 'root',
})
export class GroupService extends BaseCrudService<Group> {
  override serviceName: string = 'GroupService';

  override getUrlSegment(): string {
    return this.urlService.URLS.GROUP;
  }
}
