import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

import { AuthService } from '@/services/auth/auth.service';
import { AlertService } from '@/services/shared/alert.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { ROLES_ENUM } from '@/enums/roles-enum';

export const authGuard: any = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const alertService = inject(AlertService);
  const cookieService = inject(CookieService);
  const localStorageService = inject(LocalStorageService);

  const expectedRoles = collectExpectedRoles(route);
  const requiredPrivilege = route.data?.['privilegeId'];
  const userDataCookie = cookieService.getCookie(COOKIE_ENUM.USER_DATA);

  // 🚫 No cookie → session expired
  if (!userDataCookie) {
    authService.setUser(undefined);
    return router.createUrlTree(['/login']);
  }

  // 🔐 Roles check
  const checkRoles = () => {
    const currentUserRoleIds = cookieService.getUserRole() || [];

    // Only a user whose single working role is read-only is kept out; read-only plus another
    // role opens the page for that role
    if (route.data?.['denyReadOnly'] && cookieService.hasOnlyReadOnlyRole(currentUserRoleIds)) {
      return router.createUrlTree(['/final-orders']);
    }

    if (expectedRoles.length === 0) return true;

    return currentUserRoleIds.includes(ROLES_ENUM.APPLICANT)
      ? router.createUrlTree(['/401'])
      : true;
  };

  // 📌 Collect roles from parent + child routes
  function collectExpectedRoles(r: ActivatedRouteSnapshot): string[] {
    const roles: string[] = [];

    let current: ActivatedRouteSnapshot | null = r;
    while (current) {
      const rRoles = current.data?.['roles'] as string[] | undefined;
      if (Array.isArray(rRoles)) roles.push(...rRoles);
      current = current.parent;
    }

    let child = r.firstChild;
    while (child) {
      const cRoles = child.data?.['roles'] as string[] | undefined;
      if (Array.isArray(cRoles)) roles.push(...cRoles);
      child = child.firstChild;
    }

    return Array.from(new Set(roles));
  }

  // 🚀 Main Guard Flow (بدون refresh)
  return authService.getUser$().pipe(
    switchMap((user) => {
      // 1️⃣ Build user from cookie if missing
      let currentUser = user;

      if (!currentUser) {
        currentUser = authService.loadUserFromCookie();

        if (!currentUser) {
          alertService.showErrorMessage({ messages: ['COMMON.NOT_AUTHORIZED'] });
          return of(router.createUrlTree(['/login']));
        }

        authService.setUser(currentUser);
      }

      // 2️⃣ Privilege check
      if (requiredPrivilege && !authService.hasPrivilege(requiredPrivilege)) {
        return of(router.createUrlTree(['/401']));
      }

      // 3️⃣ Role check
      return of(checkRoles());
    })
  );
};
