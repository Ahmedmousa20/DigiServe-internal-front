import { BaseCrudService } from '@/abstracts/base-crud-service';
import { AboutUs } from '@/models/features/lookups/about-us/aboutUs';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';

@CastResponseContainer({
  $default: {
    model: () => AboutUs,
  },
  $pagination: {
    model: () => PaginatedList<AboutUs>,
    unwrap: 'data',
    shape: { 'list.*': () => AboutUs },
  },
})

@Injectable({
  providedIn: 'root'
})

export class AboutUsService extends BaseCrudService<AboutUs>{
  override serviceName: string = 'AboutUsService';

  override getUrlSegment(): string {
    return this.urlService.URLS.ABOUT_US;
  }

}
