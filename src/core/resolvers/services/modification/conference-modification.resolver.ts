
import { ConferenceModificationService } from '@/services/features/summit/conference/conference-modification.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const ConferenceModificationResolver: ResolveFn<any> = (route) => {
  const conferenceModificationService = inject(ConferenceModificationService);
  const requestNumber = route.paramMap.get('requestNumber');
  return conferenceModificationService.getConferenceModificationDetailsByRequestNumber(
    requestNumber?.toString() ?? ''
  );
};
