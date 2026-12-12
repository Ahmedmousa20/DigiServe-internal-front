import { MessageType } from '@/models/features/lookups/MessgaeType/message-type';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { MessageTypeService } from '@/services/lookups/message-type.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const MessageTypeResolver: ResolveFn<PaginatedList<MessageType>> = () => {
  const privacyService = inject(MessageTypeService);
  return privacyService.loadPaginatedSP(new PaginationParams());
};
