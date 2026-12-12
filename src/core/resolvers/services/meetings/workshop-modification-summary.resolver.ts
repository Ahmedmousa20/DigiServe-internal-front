import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { inject } from '@angular/core';

import { WorkshopModificationSummaryReadModel } from '@/models/services/workshops/modification/readModels/workshop-modification-summary-read-model.ts';
import { WorkshopModificationSummaryService } from '@/services/Services/meetings/workshop-modification-summary.service';
import { firstValueFrom } from 'rxjs';

export const workshopModificationSummaryResolver: ResolveFn<any> = async (route) => {
  const service = inject(WorkshopModificationSummaryService);

  const requestNumber = route.paramMap.get('requestNumber') ?? '';

  const data = await firstValueFrom(service.getSummaryByWorkshopId(requestNumber));

  return data;
};
