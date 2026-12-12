import { LiveEvent } from '@/models/features/live-events/live-events';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { LiveEventService } from '@/services/features/live-events/live-event.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const liveEventResolver: ResolveFn<PaginatedList<LiveEvent>> = () => {
  const liveEventService = inject(LiveEventService);
  return liveEventService.loadPaginated(new PaginationParams());
};
