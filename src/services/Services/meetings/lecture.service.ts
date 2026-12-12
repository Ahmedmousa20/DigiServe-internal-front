import { BaseCrudService } from '@/abstracts/base-crud-service';
import { LectureDetailsReadModel } from '@/models/services/lecture/new/lectureReadModel';
import { Injectable } from '@angular/core';
import { CastResponse } from 'cast-response';
import { map, Observable } from 'rxjs';
type ApiEnvelope<T> = { status?: number; message?: string; data?: T };

@Injectable({
  providedIn: 'root'
})
export class LectureService extends BaseCrudService<LectureDetailsReadModel>{
  override serviceName: string = 'LectureService';

  override getUrlSegment(): string {
    return this.urlService.URLS.LECTURE;
  }

  /**
   * Endpoint: /Lecture/Lectures/{id}
   * Response shape (حسب اللي عندك): { status, message, data: {...} }
   */
  @CastResponse()
  getByLectureId(id: number): Observable<LectureDetailsReadModel> {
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
  getByRequestNumber(requestNumber: string): Observable<LectureDetailsReadModel> {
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
