import { LookupBaseService } from '@/abstracts/lookup-base.service';
import { BaseLookupModel } from '@/features/admin/lookups/base-lookup-model';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServiceService extends LookupBaseService<BaseLookupModel, number> {
  serviceName: string = 'ServiceService';

  override getUrlSegment(): string {
    return this.urlService.URLS.SERVICE;
  }
}
