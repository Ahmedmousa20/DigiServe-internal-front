
import { Seminar } from '@/models/features/summit/seminar/seminar';
import { SeminarService } from '@/services/features/summit/seminar/seminar.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const SeminarDetailsResolver: ResolveFn<Seminar> = (route) => {
  const seminarService = inject(SeminarService);
  const requestNumber = route.paramMap.get('requestNumber');
  return seminarService.getDetailsByRequestNumber(requestNumber?.toString() ?? '');
};
