import { ENTITY_TYPE_ENUM } from '@/enums/entity-type';
import { ProfileData } from '@/models/features/orders/linked-account/profileData';
import { CapabilitiesHeadquarterService } from '@/services/features/linked-account/capabilities-headquarter.service';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { catchError, firstValueFrom, map, of } from 'rxjs';

/**
 * Resolves `GET /linked-accounts/GetProfileData/{id}` for the linked-account details pages.
 *
 * For hosting venues the profile DTO has no venue-level sub-classification or ownership, so the
 * capabilities-headquarter record is loaded as well and attached as `capabilitiesHeadquarter`.
 * That call is best-effort: if it fails the page still renders from the profile data.
 */
export const ProfileDataResolver: ResolveFn<ProfileData | null> = async (
  route: ActivatedRouteSnapshot
) => {
  const linkedAccountService = inject(LinkedAccountService);
  const capabilitiesHeadquarterService = inject(CapabilitiesHeadquarterService);
  const id = Number(route.paramMap.get('id') ?? route.paramMap.get('linkedAccountId'));
  if (!id) return null;

  const profileData = await firstValueFrom(linkedAccountService.getProfileData(id));
  const entityTypeId = profileData?.linkedAccount?.entityTypeId ?? profileData?.entityTypeId;
  if (profileData && entityTypeId === ENTITY_TYPE_ENUM.HOSTING_VENUE) {
    profileData.capabilitiesHeadquarter = await firstValueFrom(
      capabilitiesHeadquarterService.getByLinkedAccountId(id).pipe(
        // The backend wraps this response twice (ApiResponse.data.data).
        map((response: any) => response?.data ?? response ?? null),
        catchError(() => of(null))
      )
    );
  }
  return profileData;
};
