import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { CookieService } from '@/services/shared/cookie.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';

// The only pages an extend invoices user works with: their home, the extend expired invoice
// page and the general pages linked from the header
const EXTEND_INVOICES_USER_ROUTES = [
  'officer-home',
  'expired-registration-invoices',
  'about-us',
  'contact-us',
];

/**
 * Keeps the extend invoices user inside their own pages: any other page of the main layout
 * (opened by url or from browser history) sends them back to their home.
 */
export const extendInvoicesUserGuard: CanActivateChildFn = (childRoute) => {
  const router = inject(Router);
  const cookieService = inject(CookieService);

  if (!cookieService.isExtendInvoicesUser()) return true;

  const path = childRoute.routeConfig?.path ?? '';
  return EXTEND_INVOICES_USER_ROUTES.includes(path) || router.createUrlTree(['/officer-home']);
};

/**
 * The extend expired invoice page is open to holders of the extend invoices role only:
 * anyone else is sent back to their own home.
 */
export const extendInvoicesPageGuard: CanActivateFn = () => {
  const router = inject(Router);
  const cookieService = inject(CookieService);
  const nav = inject(DynamicNavigationService);

  return cookieService.canExtendInvoices() || router.createUrlTree(['/' + nav.gotToHomeRoute()]);
};
