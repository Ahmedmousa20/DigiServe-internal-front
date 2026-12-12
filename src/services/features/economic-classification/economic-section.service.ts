import { BaseCrudService } from '@/abstracts/base-crud-service';
import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => EconomicSection,
  },
  $pagination: {
    model: () => PaginatedList<EconomicSection>,
    unwrap: 'data',
    shape: { 'list.*': () => EconomicSection },
  },
})
@Injectable({
  providedIn: 'root',
})
export class EconomicSectionService extends BaseCrudService<EconomicSection> {
  override serviceName: string = 'EconomicSectionService';

  override getUrlSegment(): string {
    return this.urlService.URLS.ECONOMIC_SECTION;
  }
}
