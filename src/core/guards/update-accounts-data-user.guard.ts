import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { CookieService } from '@/services/shared/cookie.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';

// The only pages an update accounts data user works with: their home, the update account data
// page and the general pages linked from the header
const UPDATE_ACCOUNTS_DATA_USER_ROUTES = [
  'officer-home',
  'update-account-data',
  'about-us',
  'contact-us',
];

/**
 * Keeps the update accounts data user inside their own pages: any other page of the main layout
 * (opened by url or from browser history) sends them back to their home.
 */
export const updateAccountsDataUserGuard: CanActivateChildFn = (childRoute) => {
  const router = inject(Router);
  const cookieService = inject(CookieService);

  if (!cookieService.isUpdateAccountsDataUser()) return true;

  const path = childRoute.routeConfig?.path ?? '';
  return UPDATE_ACCOUNTS_DATA_USER_ROUTES.includes(path) || router.createUrlTree(['/officer-home']);
};

/**
 * The update account data page is open to holders of the update accounts data role only:
 * anyone else is sent back to their own home.
 */
export const updateAccountsDataPageGuard: CanActivateFn = () => {
  const router = inject(Router);
  const cookieService = inject(CookieService);
  const nav = inject(DynamicNavigationService);

  return cookieService.canUpdateAccountsData() || router.createUrlTree(['/' + nav.gotToHomeRoute()]);
};
