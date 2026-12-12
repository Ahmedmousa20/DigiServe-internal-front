import { BaseCrudService } from '@/abstracts/base-crud-service';
import { WorkshopDetailsReadModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { Injectable } from '@angular/core';
import { CastResponse } from 'cast-response';
import { Observable, map } from 'rxjs';

type ApiEnvelope<T> = { status?: number; message?: string; data?: T };

@Injectable({ providedIn: 'root' })
export class WorkshopDetailsService extends BaseCrudService<WorkshopDetailsReadModel> {
  override serviceName = 'WorkshopDetailsService';

  override getUrlSegment(): string {
    return this.urlService.URLS.WORKSHOP;
  }

  /**
   * Endpoint: /WORKSHOP/Workshops/{id}
   * Response shape (حسب اللي عندك): { status, message, data: {...} }
   */
  @CastResponse()
  getByWorkshopId(id: number): Observable<WorkshopDetailsReadModel> {
    return this.http
      .get<ApiEnvelope<any>>(`${this.getUrlSegment()}/${id}`, {
        withCredentials: true,
      })
      .pipe(
        // مهم جدًا: CastResponse غالبًا بيشتغل على الـ stream كله،
        // لكن أنت عندك البيانات داخل envelope.data، فهنا بنفكها قبل التحويل
        map((res) => res?.data ?? res)
      ) as any;
  }
  getByRequestNumber(requestNumber: string): Observable<WorkshopDetailsReadModel> {
    return this.http
      .get<ApiEnvelope<any>>(`${this.getUrlSegment()}/preview/${requestNumber}`, {
        withCredentials: true,
      })
      .pipe(
        // مهم جدًا: CastResponse غالبًا بيشتغل على الـ stream كله،
        // لكن أنت عندك البيانات داخل envelope.data، فهنا بنفكها قبل التحويل
        map((res) => res?.data ?? res)
      ) as any;
  }
}
