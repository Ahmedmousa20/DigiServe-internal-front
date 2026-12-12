import { BaseCrudService } from '@/abstracts/base-crud-service';
import { Role } from '@/models/auth/Role/Role';
import { userProfile } from '@/models/features/Login/Profile';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { HttpParams } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { CastResponse, CastResponseContainer } from 'cast-response';
import { catchError, map, Observable } from 'rxjs';

@CastResponseContainer({
  $default: {
    model: () => Role,
  },
  $pagination: {
    model: () => PaginatedList<Role>,
    unwrap: 'data',
    shape: { 'list.*': () => Role },
  },
})
@Injectable({
  providedIn: 'root',
})
@Injectable({
  providedIn: 'root',
})
export class RoleService extends BaseCrudService<Role> {
  override serviceName: string = 'RoleService';

  // a signal holding the selected role (null when none selected)
  selectedRole = signal<{ name: string } | null>(null);

  // optional helper to clear
  clear() {
    this.selectedRole.set(null);
  }

  @CastResponse()
  getRolesByIds(ids: string[]): Observable<Role[]> {
    return this.http
      .get<ListResponseData<Role>>(`${this.getUrlSegment()}/ids`, {
        params: new HttpParams({ fromObject: { ids: ids } as any }),
        withCredentials: true,
      })
      .pipe(map((response) => response.data as Role[]))
      .pipe(
        catchError((err) => {
          // Let the global ErrorHandler handle it
          throw err;
        })
      );
  }
  changeUserActivationAsync(data: any): Observable<any> {
    return this.http.put<any>(`${this.getUrlSegment()}/activation`, data, {
      withCredentials: true,
    });
  }

  override getUrlSegment(): string {
    return this.urlService.URLS.ROLE;
  }
}
