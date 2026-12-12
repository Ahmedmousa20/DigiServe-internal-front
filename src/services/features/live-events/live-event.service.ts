
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { LiveEvent } from '@/models/features/live-events/live-events';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponseContainer } from 'cast-response';

@CastResponseContainer({
  $default: {
    model: () => LiveEvent,
  },
  $pagination: {
    model: () => PaginatedList<LiveEvent>,
    unwrap: 'data',
    shape: { 'list.*': () => LiveEvent },
  },
})
@Injectable({
  providedIn: 'root',
})
export class LiveEventService extends BaseCrudService<LiveEvent> {
  override serviceName: string = 'LiveEventService';

  override getUrlSegment(): string {
    return this.urlService.URLS.LIVE_EVENTS;
  }
}
