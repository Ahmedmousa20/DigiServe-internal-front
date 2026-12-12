import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CookieService } from '@/services/shared/cookie.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';

/**
 * The account-linking requests page is open to licensing employees, who decide on the requests,
 * and to holders of the read-only role, who view them (the same users the home page card shows
 * it to). Anyone else - a manager or general manager without the employee role, for example - is
 * sent back to their own home when they open it by url.
 */
export const linkedAccountManagementPageGuard: CanActivateFn = () => {
  const router = inject(Router);
  const cookieService = inject(CookieService);
  const nav = inject(DynamicNavigationService);

  return (
    cookieService.isEmployee() ||
    cookieService.hasReadOnlyRole() ||
    router.createUrlTree(['/' + nav.gotToHomeRoute()])
  );
};
