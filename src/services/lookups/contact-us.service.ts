import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ContactUs } from '@/models/features/lookups/contact-us/contact-us';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';

@CastResponseContainer({
  $default: {
    model: () => ContactUs,
  },
  $pagination: {
    model: () => PaginatedList<ContactUs>,
    unwrap: 'data',
    shape: { 'list.*': () => ContactUs },
  },
})

@Injectable({
  providedIn: 'root',
})
export class ContactUsService extends BaseCrudService<ContactUs> {
  serviceName: string = 'ContactUsService';

  override getUrlSegment(): string {
    return this.urlService.URLS.CONTACT_US;
  }
}
