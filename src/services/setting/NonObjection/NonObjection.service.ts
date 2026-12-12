import { BaseCrudService } from '@/abstracts/base-crud-service';
import { EnumValue } from '@/models/features/setting/enumValue';
import { NonObjection } from '@/models/features/setting/NonObjection/NonObjection';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => NonObjection,
  },
  $pagination: {
    model: () => PaginatedList<NonObjection>,
    unwrap: 'data',
    shape: { 'list.*': () => NonObjection },
  },
})
@Injectable({
  providedIn: 'root',
})
export class NonObjectionService extends BaseCrudService<NonObjection> {
  override serviceName: string = 'NonObjectionService';

  override getUrlSegment(): string {
    return this.urlService.URLS.NON_OBJECTION;
  }
}
