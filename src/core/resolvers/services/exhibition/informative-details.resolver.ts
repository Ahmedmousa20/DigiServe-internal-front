import { Informative } from '@/models/features/exhibition/informative/informative';
import { InformativeModificationService } from '@/services/features/exhibition/informative-modification/informative-modification.service';
import { InformativeService } from '@/services/features/exhibition/informative/informative.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const informativeDetailsResolver: ResolveFn<Informative> = (route) => {
  const informativeService = inject(InformativeService);
  const requestNumber = route.paramMap.get('requestNumber');
  return informativeService.getDetailsByRequestNumber(requestNumber?.toString() ?? '');
};
