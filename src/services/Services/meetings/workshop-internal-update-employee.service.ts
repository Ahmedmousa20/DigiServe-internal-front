import { BaseCrudService } from '@/abstracts/base-crud-service';
import { updateInternalEmployee } from '@/models/services/workshops/new/updateInternalEmployee';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { Injectable } from '@angular/core';
import { CastResponse } from 'cast-response';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WorkshopInternalUpdateEmployeeService extends BaseCrudService<updateInternalEmployee>{
 override serviceName = 'WorkshopInternalUpdateEmployeeService';

  override getUrlSegment(): string {
    return this.urlService.URLS.WORKSHOP;
  }

  /**
   * Endpoint: /WORKSHOP/Workshops/{id}
   * Response shape (حسب اللي عندك): { status, message, data: {...} }
   */
  @CastResponse()
updateInternalEmployee(model: any): Observable<any> {
  return this.http.put<any>(
    `${this.getUrlSegment()}/updateInternal`,
    model
  );
}

}
