import { CommercialModification } from '@/models/features/exhibition/commercial-modification/commercial-modifiction';
import { CommercialModificationService } from '@/services/features/exhibition/commecial-modification/commercial-modification-service';
import { SeminarModificationService } from '@/services/features/summit/seminar/seminar-modification-service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const SeminarModificationResolver: ResolveFn<any> = (route) => {
  const seminarModificationService = inject(SeminarModificationService);
  const requestNumber = route.paramMap.get('requestNumber');
  return seminarModificationService.getSeminarModificationDetailsByRequestNumber(
    requestNumber?.toString() ?? ''
  );
};
