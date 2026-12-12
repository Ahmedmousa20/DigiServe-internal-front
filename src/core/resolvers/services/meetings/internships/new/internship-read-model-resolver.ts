import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { InternshipReadModel } from '@/models/services/internships/new/read-models/internship-read-model';
import { InternshipService } from '@/services/Services/meetings/internships/new/internship.service';

export const internshipReadModelResolver: ResolveFn<InternshipReadModel> = (route) => {
  const svc = inject(InternshipService);

  const requestNumber = route.paramMap.get('requestNumber');
  return svc.getByRequestNumber(requestNumber?.toString() ?? '');
};
