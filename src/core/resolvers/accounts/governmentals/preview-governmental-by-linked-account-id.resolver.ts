import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { GovernmentalService } from '@/services/accounts/governmental.service';
import { ReadGovernmentalModel } from '@/models/features/accounts/governmentals/read-models/read-government-model';

export const PreviewGovernmentalByLinkedAccountIdResolver: ResolveFn<ReadGovernmentalModel> = (
  route
) => {
  const speakerService = inject(GovernmentalService);
  const linkedAccountId = route.paramMap.get('linkedAccountId');
  var result = firstValueFrom(speakerService.previewByLinkedAccountId(Number(linkedAccountId)));
  return result;
};
