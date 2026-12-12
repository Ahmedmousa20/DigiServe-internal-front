import { InformativeModificationService } from '@/services/features/exhibition/informative-modification/informative-modification.service';
import { InformativeService } from '@/services/features/exhibition/informative/informative.service';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

function getParam(route: any, key: string): string | null {
  while (route) {
    const value = route.paramMap?.get?.(key);
    if (value) return value;
    route = route.parent;
  }
  return null;
}
export const InformativeModificationResolver: ResolveFn<any> = (route) => {
  const informativeModificationService = inject(InformativeModificationService);
  const requestNumber = route.paramMap.get('requestNumber');
  return informativeModificationService.getInformativeModificationDetailsByRequestNumber(
    requestNumber?.toString() ?? ''
  );
};
