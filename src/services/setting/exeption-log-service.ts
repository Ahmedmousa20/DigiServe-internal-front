import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { ExceptionLog } from '@/models/features/setting/SystemSetting/exception-log';
import { PaginationParams } from '@/models/shared/pagination-params';

@Injectable({
  providedIn: 'root',
})
export class ExceptionLogService extends BaseCrudService<ExceptionLog> {
  override getUrlSegment(): string {
    return this.urlService.URLS.EXEPTION_LOGS;
  }
  override serviceName: string = 'ExceptionLogService';

  getExceptions(paginationParams: PaginationParams) {
    return this.http.get<ExceptionLog[]>(
      this.getUrlSegment() +
        `?pageNumber=${paginationParams.pageNumber}&pageSize=${paginationParams.pageSize}`
    );
  }
}
