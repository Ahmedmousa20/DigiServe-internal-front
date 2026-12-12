import { AccompanyingCommercial } from '@/models/features/summit/accompanying-commercial/accompanying-commercial';
import { Conference } from '@/models/features/summit/conference/conference';
import { AccompanyingCommercialService } from '@/services/features/summit/accompanying-commercial/accompanying-commercial.service';
import { ConferenceService } from '@/services/features/summit/conference/conference.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const conferenceDetailsResolver: ResolveFn<Conference> = (route) => {
  const conferenceService = inject(ConferenceService);
  const requestNumber = route.paramMap.get('requestNumber');
  return conferenceService.getDetailsByRequestNumber(requestNumber?.toString() ?? '');
};
