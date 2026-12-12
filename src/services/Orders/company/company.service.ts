import { Injectable } from '@angular/core';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { Observable, of, switchMap } from 'rxjs';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { Company } from '@/models/features/orders/linked-account/company/company';

@CastResponseContainer({
  $default: {
    model: () => Company,
  },
  $pagination: {
    model: () => PaginatedList<Company>,
    unwrap: 'data',
    shape: { 'list.*': () => Company },
  },
})
@Injectable({
  providedIn: 'root',
})
export class CompanyService extends BaseCrudService<Company> {
  override serviceName: string = 'CompanyService';

  /**
   * Define the API base endpoint segment
   */
  override getUrlSegment(): string {
    // Make sure this matches your backend base URL
    return this.urlService.URLS.COMPANY;
  }
}
