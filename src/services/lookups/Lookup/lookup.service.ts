import { BaseCrudService } from '@/abstracts/base-crud-service';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { Injectable } from '@angular/core';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { Observable, of, switchMap } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => Lookup,
  },
  $pagination: {
    model: () => PaginatedList<Lookup>,
    unwrap: 'data',
    shape: { 'list.*': () => Lookup },
  },
})

@Injectable({
  providedIn: 'root',
})
export class LookupService extends BaseCrudService<Lookup> {
  override serviceName: string = 'LookupService';

  @CastResponse()
  GetLookupByLookupTypeId(LookupId: number): Observable<Lookup[]> {
    return this.http
      .get<any>(`${this.getUrlSegment()}/GetLookupByLookupTypeId?LookupTypeId=${LookupId}`, { withCredentials: true })
      .pipe(
        switchMap((response: ListResponseData<Lookup>) => {
          return of(response.data);
        })
      );
  }

  override getUrlSegment(): string {
    return this.urlService.URLS.LOOKUP;
  }
}
