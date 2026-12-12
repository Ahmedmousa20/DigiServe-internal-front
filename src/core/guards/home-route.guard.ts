import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';

/**
 * Keeps each user on the home page of their own role (admin-home / officer-home).
 * Stale history entries (e.g. browser back after switching users) are redirected
 * to the correct home instead of rendering another role's home page.
 */
export const homeRouteGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const nav = inject(DynamicNavigationService);
  const homeRoute = nav.gotToHomeRoute();

  if (homeRoute === '404' || route.routeConfig?.path === homeRoute) return true;

  return router.createUrlTree(['/' + homeRoute]);
};
