import { BaseCrudService } from '@/abstracts/base-crud-service';

import { PaginationParams } from '@/models/shared/pagination-params';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ChangePasswordResponse } from './auth/UserRole.service';
import { EntityTypeService } from './setting/entity-type.service';

@Injectable({
  providedIn: 'root',
})
export class ServiceEntityTypeService extends BaseCrudService<EntityTypeService> {
  override serviceName: string = 'EntityTypeService';

  BulkServiceEntityType(data: any): Observable<any> {
    return this.http.post<any>(`${this.getUrlSegment()}/bulk`, data, {
      withCredentials: true,
    });
  }

  getServicesByEntityType(entityTypeId: any): Observable<any> {
    return this.http.get<any>(`${this.getUrlSegment()}/getServicesByEntityType?entityTypeId=${entityTypeId} `, {
      withCredentials: true,
    });
  }

  override getUrlSegment(): string {
    return this.urlService.URLS.SERVICE_ENTITY_TYPE;
  }
}
