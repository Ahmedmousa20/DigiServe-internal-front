import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';

import { firstValueFrom } from 'rxjs';
import { GatheringModificationSummaryService } from '@/services/Services/meetings/gathering/new/gathering-modification-summary.service';

export const gatheringModificationSummaryResolver: ResolveFn<any> = async (route) => {
  const service = inject(GatheringModificationSummaryService);

  const requestNumber = route.paramMap.get('requestNumber') ?? '';

  const data = await firstValueFrom(service.getSummaryByWorkshopId(requestNumber));

  return data;
};
