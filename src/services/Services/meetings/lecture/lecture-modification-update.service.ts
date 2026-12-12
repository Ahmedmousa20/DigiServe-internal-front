import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { CastResponse, CastResponseContainer, HasInterception } from 'cast-response';

import { BaseCrudService } from '@/abstracts/base-crud-service';
import { SingleResponseData } from '@/models/shared/response/single-response-data';
import { Observable } from 'rxjs';
import { UpdateLectureModification } from '@/models/services/lecture/modification/update-lecture-modification-model';

@CastResponseContainer({
  $default: {
    model: () => UpdateLectureModification,
  },
})
@Injectable({
  providedIn: 'root',
})
export class LectureModificationUpdateService extends BaseCrudService<UpdateLectureModification> {
  override serviceName: string = 'LectureModificationUpdateService';

  override getUrlSegment(): string {
    return this.urlService.URLS.LECTURE_MODIFICATION_SUMMARY;
  }

  /** PUT update modification */
  @CastResponse()
  @HasInterception
  updateLectureModification(
    id: number,
    request: Partial<UpdateLectureModification>
  ): Observable<any> {
    const params = new HttpParams().set('id', id);

    const { id: _ignore, $$__service_name__$$, ...body } = request as any;

    return this.http.put<any>(`${this.getUrlSegment()}/updateInternal`, body, { params });
  }

  @CastResponse()
  @HasInterception
  updateLectureModificationDate(
    // request: Partial<UpdateLectureModification>
    request: any
  ): Observable<any> {
    return this.http.put<any>(`${this.getUrlSegment()}/updateInternal`, request);
  }
}
