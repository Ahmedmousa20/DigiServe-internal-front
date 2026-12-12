import { InternshipModificationSummaryReadModel } from '@/models/services/internships/modification/read-models/internship-modification-summary-read-model.ts';
import { Injectable } from '@angular/core';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { CastResponse, CastResponseContainer, HasInterception } from 'cast-response';
import { UpdateServiceModel } from '@/models/shared/write-models/update/update-model';
import { Observable } from 'rxjs';


@CastResponseContainer({
  $default: {
    model: () => UpdateServiceModel,
  },
})
@Injectable({
  providedIn: 'root',
})
export class UpdateInternshipModificationService extends BaseCrudService<UpdateServiceModel> {
  override serviceName: string = 'UpdateInternshipModificationService';

  override getUrlSegment(): string {
    return this.urlService.URLS.INTERNSHIP_MODIFICATION;
  }

  @CastResponse()
  @HasInterception
  updateInternshipModification(
    request: UpdateServiceModel
  ): Observable<any> {

    return this.http.put<any>(`${this.getUrlSegment()}/internal`, request);
  }
}
