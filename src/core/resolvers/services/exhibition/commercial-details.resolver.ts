import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { CommercialService } from '@/services/features/exhibition/commercial/commercial.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const commercialDetailsResolver: ResolveFn<Commercial> = (route) => {
  const commercialService = inject(CommercialService);
  const requestNumber = route.paramMap.get('requestNumber');
  return commercialService.getDetailsByRequestNumber(requestNumber?.toString() ?? '');
};
