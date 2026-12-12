import { HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { PaginationParams } from '@/models/shared/pagination-params';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { RequestActionLogService } from '@/services/Services/request-action-log/request-action-log.service';
import { RequestActionLogFilter } from '@/models/services/request-action-log/request-action-log.filter';

export const requestActionLogResolver: ResolveFn<PaginatedList<RequestActionLog>> = (
  route: ActivatedRouteSnapshot
) => {
  const service = inject(RequestActionLogService);

  const pagination = new PaginationParams();

  return service.getRequestActionLogPagination(new PaginationParams());
};
