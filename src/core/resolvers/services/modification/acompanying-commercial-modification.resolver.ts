import { CommercialModification } from '@/models/features/exhibition/commercial-modification/commercial-modifiction';
import { CommercialModificationService } from '@/services/features/exhibition/commecial-modification/commercial-modification-service';
import { AccompanyingCommercialModificationService } from '@/services/features/summit/accompanying-commercial/accompanying-commercial-modification-service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const AccompanyingCommercialModificationResolver: ResolveFn<any> = (route) => {
  const accompanyingcommercialModificationService = inject(AccompanyingCommercialModificationService);
  const requestNumber = route.paramMap.get('requestNumber');
  return accompanyingcommercialModificationService.getAccompanyingCommercialModificationDetailsByRequestNumber(
    requestNumber?.toString() ?? ''
  );
};
