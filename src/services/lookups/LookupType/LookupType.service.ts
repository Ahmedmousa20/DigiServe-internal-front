import { BaseCrudService } from '@/abstracts/base-crud-service';
import { LookupType } from '@/models/features/lookups/Lookup-type/lookup-type';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import {CastResponseContainer } from 'cast-response';

@CastResponseContainer({
  $default: {
    model: () => LookupType,
  },
  $pagination: {
    model: () => PaginatedList<LookupType>,
    unwrap: 'data',
    shape: { 'list.*': () => LookupType },
  },
})
@Injectable({
  providedIn: 'root',
})
@Injectable({
  providedIn: 'root',
})
export class LookupTypeService extends BaseCrudService<LookupType> {
  override serviceName: string = 'LookupTypeService';

  override getUrlSegment(): string {
    return this.urlService.URLS.LOOKUP_TYPE;
  }
}
