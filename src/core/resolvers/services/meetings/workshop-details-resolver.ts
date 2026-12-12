import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { WorkshopDetailsReadModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { WorkshopDetailsService } from '@/services/Services/meetings/workshop-details.service';


export const workshopDetailsResolver: ResolveFn<WorkshopDetailsReadModel> = (route) => {
  const svc = inject(WorkshopDetailsService);

  const requestNumber =route.paramMap.get('requestNumber');
  return svc.getByRequestNumber(requestNumber?.toString() ?? '');
};
