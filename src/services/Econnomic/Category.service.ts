import { BaseCrudService } from '@/abstracts/base-crud-service';
import { Category } from '@/models/features/Economic/categories/categorie';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';

@CastResponseContainer({
  $default: {
    model: () => Category,
  },
  $pagination: {
    model: () => PaginatedList<Category>,
    unwrap: 'data',
    shape: { 'list.*': () => Category },
  },
})
@Injectable({
  providedIn: 'root',
})
@Injectable({
  providedIn: 'root',
})
export class CategoryService extends BaseCrudService<Category> {
  override serviceName: string = 'CategoryService';

  override getUrlSegment(): string {
    return this.urlService.URLS.CATEGORY;
  }
}
