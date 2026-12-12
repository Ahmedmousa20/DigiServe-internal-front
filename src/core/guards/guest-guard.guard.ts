import { COOKIE_ENUM } from "@/enums/cookie-enum";
import { AuthService } from "@/services/auth/auth.service";
import { CookieService } from "@/services/shared/cookie.service";
import { DynamicNavigationService } from "@/services/features/application-inbox-request/dynamic-navigation.Service";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { map } from "rxjs";

export const guestGuard: any = () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const cookieService = inject(CookieService);
    const dynamicNavigationService = inject(DynamicNavigationService);
    const userDataCookie = cookieService.getCookie(COOKIE_ENUM.USER_DATA);
    if (userDataCookie) {
        return authService.getUser$().pipe(
            map((user) => {
                const currentUser = user ?? authService.loadUserFromCookie();

                if (currentUser) {
                    return router.createUrlTree(['/' + dynamicNavigationService.gotToHomeRoute()]);
                }

                return true;
            })
        );
    }

    return true;
};