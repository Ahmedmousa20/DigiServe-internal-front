import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';

import { firstValueFrom } from 'rxjs';
import { InternshipModificationService } from '@/services/Services/meetings/internships/modification/internship-modification.service';

export const InternshipModificationSummaryResolver: ResolveFn<any> = async (route) => {
  const service = inject(InternshipModificationService);
  const requestNumber = route.paramMap.get('requestNumber') ?? '';
  const data = await firstValueFrom(service.getSummaryByRequestNumber(requestNumber));
  return data;
};
