import { CommercialModification } from '@/models/features/exhibition/commercial-modification/commercial-modifiction';
import { CommercialModificationService } from '@/services/features/exhibition/commecial-modification/commercial-modification-service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const CommercialModificationResolver: ResolveFn<any> = (route) => {
  const commercialModificationService = inject(CommercialModificationService);
  const requestNumber = route.paramMap.get('requestNumber');
  return commercialModificationService.getCommercialModificationDetailsByRequestNumber(
    requestNumber?.toString() ?? ''
  );
};
