import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { gatheringDetailsReadModel } from '@/models/services/gathering/new/gathering-read-model';
import { gatheringDetailsService } from '@/services/Services/meetings/gathering/new/gathering-details.service';

export const gatheringDetailsResolver: ResolveFn<gatheringDetailsReadModel> = (route) => {
  const svc = inject(gatheringDetailsService);

  const requestNumber = route.paramMap.get('requestNumber');
  return svc.getByRequestNumber(requestNumber?.toString() ?? '');
};
