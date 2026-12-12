import { Region } from '@/models/features/lookups/region/region';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { Injectable } from '@angular/core';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { Observable, switchMap, of } from 'rxjs';
import { BaseCrudService } from './base-crud-service';
import { BaseLookupModel } from '@/features/admin/lookups/base-lookup-model';
import { LookupType } from '@/models/features/lookups/Lookup-type/lookup-type';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { HttpParams } from '@angular/common/http';
@CastResponseContainer({
  $lookup: {
    model: () => BaseLookupModel,
    unwrap: 'data',
    shape: { data: () => BaseLookupModel },
  },
})
@Injectable({
  providedIn: 'root',
})
export abstract class LookupBaseService<T, TKEY> extends BaseCrudService<T, TKEY> {
  getUrlSegmentLookup(): string {
    return this.urlService.URLS.LOOKUP_BY_LOOKUP_TYPE;
  }
  getUrlSegmentSubLookup(): string {
    return this.urlService.URLS.SUB_LOOKUP_BY_LOOKUP;
  }

  @CastResponse(undefined, { fallback: '$lookup' })
  getLookup(): Observable<BaseLookupModel[]> {
    return this.http
      .get<ListResponseData<BaseLookupModel>>(this.getUrlSegment() + '/' + 'lookup', {
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<BaseLookupModel>) => {
          return of(response.data);
        })
      );
  }

  // get lookup type by id
  getLookupTypeId(lookupTypeId: number): Observable<Lookup[]> {
    const params = new HttpParams().set('lookupTypeId', lookupTypeId);
    return this.http
      .get<ListResponseData<Lookup>>(this.getUrlSegmentLookup(), {
        params,
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<Lookup>) => {
          return of(response.data);
        })
      );
  }
  // get active lookups of the given type
  getActiveLookupByLookupTypeId(lookupTypeId: number): Observable<Lookup[]> {
    const params = new HttpParams().set('lookupTypeId', lookupTypeId);
    return this.http
      .get<ListResponseData<Lookup>>(this.urlService.URLS.LOOKUP_ACTIVE_BY_TYPE, {
        params,
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<Lookup>) => {
          return of(response.data);
        })
      );
  }

  // get all active subLookups whose parent lookup is of the given type (e.g. REGION => all cities)
  getSubLookupByLookupTypeId(lookupTypeId: number): Observable<Lookup[]> {
    const params = new HttpParams().set('lookupTypeId', lookupTypeId);
    return this.http
      .get<ListResponseData<Lookup>>(this.urlService.URLS.SUB_LOOKUP_BY_TYPE, {
        params,
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<Lookup>) => {
          return of(response.data);
        })
      );
  }

  // get subLookup type by id of lookup
  getSubLookupByLookupId(lookupId: number): Observable<Lookup[]> {
    const params = new HttpParams().set('lookupId', lookupId);
    return this.http
      .get<ListResponseData<Lookup>>(this.getUrlSegmentSubLookup(), {
        params,
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<Lookup>) => {
          return of(response.data);
        })
      );
  }
}
