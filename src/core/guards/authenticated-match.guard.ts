import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { AuthService } from '@/services/auth/auth.service';

/**
 * canMatch guard: the route matches only when a user session exists.
 *
 * Unlike authGuard it never redirects. When it returns false the router
 * skips this route config and continues matching the following ones, which
 * lets the same path be served by the main layout for logged-in users and
 * by the auth layout for guests (e.g. /about-us).
 */
export const authenticatedMatchGuard: CanMatchFn = () => {
  const authService = inject(AuthService);
  return !!(authService.getCurrentUser() ?? authService.loadUserFromCookie());
};
