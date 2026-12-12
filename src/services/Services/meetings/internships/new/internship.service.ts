import { BaseCrudService } from '@/abstracts/base-crud-service';
import { InternshipReadModel } from '@/models/services/internships/new/read-models/internship-read-model';
import { WorkshopDetailsReadModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { UpdateServiceModel } from '@/models/shared/write-models/update/update-model';
import { Injectable } from '@angular/core';
import { CastResponse } from 'cast-response';
import { Observable, map } from 'rxjs';

type ApiEnvelope<T> = { status?: number; message?: string; data?: T };

@Injectable({ providedIn: 'root' })
export class InternshipService extends BaseCrudService<InternshipReadModel> {
  override serviceName = 'InternshipService';

  override getUrlSegment(): string {
    return this.urlService.URLS.INTERNSHIP;
  }
  getByRequestNumber(requestNumber: string): Observable<InternshipReadModel> {
    return this.http
      .get<ApiEnvelope<any>>(`${this.getUrlSegment()}/preview/${requestNumber}`, {
        withCredentials: true,
      })
      .pipe(
        map((res) => res?.data ?? res)
      ) as any;
  }

  @CastResponse()
  updateInternalEmployee(model: UpdateServiceModel): Observable<any> {
    return this.http.put<any>(
      `${this.getUrlSegment()}/Internal`,
      model
    );
  }
}
