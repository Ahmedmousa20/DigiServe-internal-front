import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, switchMap, throwError, EMPTY } from 'rxjs';
import { inject } from '@angular/core';

import { AuthService } from '@/services/auth/auth.service';
import { ConfigService } from '@/services/config.service';

export const AuthInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) => {
  const authService = inject(AuthService);
  const configService = inject(ConfigService);

  const isApi = req.url.startsWith(configService.CONFIG.BASE_URL);
  const isAuthRequest =
    req.url.includes('login') || req.url.includes('refresh') || req.url.includes('logout');

  let request = req;

  if (isApi) {
    request = req.clone({ withCredentials: true });
  }

  return next(request).pipe(
    catchError((error) => {
      // request was cancelled
      if (error?.name === 'AbortError') {
        return EMPTY;
      }

      // لو refresh نفسه رجع 401 → logout
      if (error.status === 401 && req.url.includes('refresh')) {
        authService.handleUnauthorized();
        return throwError(() => error);
      }

      // لو 401 عادي → حاول تعمل refresh مرة
      if (error.status === 401 && !isAuthRequest) {
        return authService.refreshToken().pipe(
          switchMap(() => next(request)) // retry original request
        );
      }

      if (error.status === 429) {
        error.messageKey = 'TOO_MANY_REQUESTS';
        return throwError(() => error);
      }

      return throwError(() => error);
    })
  );
};
