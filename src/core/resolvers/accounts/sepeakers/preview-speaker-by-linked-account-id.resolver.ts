import { SpeakerService } from '@/services/accounts/speaker.service';
import { ReadSpeakerModel } from './../../../../shared/models/features/accounts/speakers/read-models/read-speaker-model';
import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { debounceTime, firstValueFrom } from 'rxjs';

export const PreviewSpeakerByLinkedAccountIdResolver: ResolveFn<ReadSpeakerModel> = (route) => {
  const speakerService = inject(SpeakerService);
  const linkedAccountId = route.paramMap.get('linkedAccountId');

  var result = firstValueFrom(speakerService.previewByLinkedAccountId(Number(linkedAccountId)));
  return result;
};
