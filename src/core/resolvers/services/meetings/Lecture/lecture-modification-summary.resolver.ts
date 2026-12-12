import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { map } from 'rxjs/operators';
import { LectureModificationSummaryService } from '@/services/Services/meetings/lecture/lecture-modification-summary.service';
import { LectureModificationSummaryReadModel } from '@/models/services/lecture/modification/lecture-modification-summary-read-model';



export const lectureModificationSummaryResolver: ResolveFn<LectureModificationSummaryReadModel> = (
  route
) => {
  const service = inject(LectureModificationSummaryService);
  const requestNumber = route.paramMap.get('requestNumber') ?? '';

  return service
    .getSummaryByLectureId(requestNumber)
    .pipe(map((data) => Object.assign(new LectureModificationSummaryReadModel(), data)));
};
