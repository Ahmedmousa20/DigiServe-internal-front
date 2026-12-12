import { LectureService } from '@/services/Services/meetings/lecture.service';
import { LectureModificationSummaryService } from '@/services/Services/meetings/lecture/lecture-modification-summary.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { forkJoin, of } from 'rxjs';




function getParam(route: any, key: string): string | null {
  while (route) {
    const value = route.paramMap.get(key);
    if (value) return value;
    route = route.parent;
  }
  return null;
}

export const lectureModificationResolver: ResolveFn<any> = (route) => {
  const lectureService = inject(LectureModificationSummaryService);


  const lectureRequestNumber = getParam(route, 'lectureRequestNumber');

  // const requestNumber = getParam(route, 'requestNumber'); // draft mode
  if (!lectureRequestNumber) throw new Error('lectureRequestNumber is required');

  return forkJoin({
    lectureModification: lectureService.getSummaryByLectureId(lectureRequestNumber),
   // informativeDetails: lectureService.getDetailsByRequestNumber(lectureRequestNumber),

    // modification: modificationId
    //   ? modificationService.getInfoByRequestNumber(modificationId).pipe(catchError(() => of(null)))
    //   : of(null),

    // draft: requestNumber
    //   ? modificationService.getDraft(requestNumber).pipe(catchError(() => of(null)))
    //   : of(null),
  });
};

