
import { AccompanyingConsumptive } from '@/models/features/summit/accompanying-consumptive/accompanying-consumptive';
import { AccompanyingConsumptiveService } from '@/services/features/summit/accompanying-consumptive/accompanying-consumptive.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const accompanyingConsumptiveDetailsResolver: ResolveFn<AccompanyingConsumptive> = (route) => {
  const accompanyingConsumptiveService = inject(AccompanyingConsumptiveService);
  const requestNumber = route.paramMap.get('requestNumber');
  return accompanyingConsumptiveService.getDetailsByRequestNumber(requestNumber?.toString() ?? '');
};
