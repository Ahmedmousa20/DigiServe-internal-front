
import { AccompanyingConsumptiveModificationService } from '@/services/features/summit/accompanying-consumptive/accompanying-consumptive-modification-service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const AccompanyingConsumptiveModificationResolver: ResolveFn<any> = (route) => {
  const accompanyingConsumptiveModificationService = inject(AccompanyingConsumptiveModificationService);
  const requestNumber = route.paramMap.get('requestNumber');
  return accompanyingConsumptiveModificationService.getAccompanyingConsumptiveModificationDetailsByRequestNumber(
    requestNumber?.toString() ?? ''
  );
};
