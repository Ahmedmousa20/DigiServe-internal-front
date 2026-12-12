import { BaseCrudService } from '@/abstracts/base-crud-service';
import { SubLookup } from '@/models/features/lookups/SubLookup/Sublookup';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';

@CastResponseContainer({
  $default: {
    model: () => SubLookup,
  },
  $pagination: {
    model: () => PaginatedList<SubLookup>,
    unwrap: 'data',
    shape: { 'list.*': () => SubLookup },
  },
})
@Injectable({
  providedIn: 'root',
})
export class SubLookupService extends BaseCrudService<SubLookup> {
  override serviceName: string = 'SubLookupService';

  override getUrlSegment(): string {
    return this.urlService.URLS.SUBLOOKUP;
  }
}
