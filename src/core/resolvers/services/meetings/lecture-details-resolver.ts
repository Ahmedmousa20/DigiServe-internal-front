import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { LectureDetailsReadModel } from '@/models/services/lecture/new/lectureReadModel';
import { LectureService } from '@/services/Services/meetings/lecture.service';


export const lectureDetailsResolver: ResolveFn<LectureDetailsReadModel> = (route) => {
  const svc = inject(LectureService);
  const requestNumber = route.paramMap.get('requestNumber');
  return svc.getByRequestNumber(requestNumber?.toString() ?? '');
};
