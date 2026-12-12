import { AccompanyingCommercial } from '@/models/features/summit/accompanying-commercial/accompanying-commercial';
import { AccompanyingCommercialService } from '@/services/features/summit/accompanying-commercial/accompanying-commercial.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const accompanyingCommercialDetailsResolver: ResolveFn<AccompanyingCommercial> = (route) => {
  const accompanyingCommercialService = inject(AccompanyingCommercialService);
  const requestNumber = route.paramMap.get('requestNumber');
  return accompanyingCommercialService.getDetailsByRequestNumber(requestNumber?.toString() ?? '');
};
