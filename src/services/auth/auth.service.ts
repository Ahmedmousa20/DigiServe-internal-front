import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, of, switchMap, tap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { SingleResponseData } from '@/models/shared/response/single-response-data';
import { User } from '@/models/auth/user';
import { BaseCrudService } from '@/abstracts/base-crud-service';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { OtpSendRequest } from '@/models/auth/otpSendRequest';
import { confirmOtp } from '@/models/auth/confirmOtp';
import { CookieService } from '../shared/cookie.service';
import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { ListResponseData } from '@/models/shared/response/list-response-data';
import { AuthModel } from '@/models/auth/auth-model';
import { LoginModel } from '@/models/auth/login-user';

@Injectable({
  providedIn: 'root',
})
export class AuthService extends BaseCrudService<User, string> {
  serviceName: string = 'AuthService';
  router = inject(Router);
  private cookieService = inject(CookieService);
  private userPrivileges: number[] = [];

  private loggedInUser: BehaviorSubject<LoggedInUser | undefined> = new BehaviorSubject<
    LoggedInUser | undefined
  >(undefined);

  getUrlSegment(): string {
    return this.urlService.URLS.AUTH;
  }

  // login(username: string, password: string) {
  //   return this.http.post<SingleResponseData<User>>(
  //     this.getUrlSegment() + '/login',
  //     {
  //       username: username,
  //       password: password,
  //     },
  //     { withCredentials: true }
  //   );
  // }
  login(loginModel: LoginModel) {
    return this.http.post<SingleResponseData<AuthModel>>(
      this.getUrlSegment() + '/login',
      loginModel,
      { withCredentials: true }
    );
  }
  // logout() {
  //   return this.http.get<SingleResponseData<User>>(this.getUrlSegment() + '/logout', {
  //     withCredentials: true,
  //   });
  // }
  // AuthService
  logout(): Observable<any> {
    return this.http
      .get(this.getUrlSegment() + '/logout', {
        withCredentials: true,
      })
      .pipe(
        tap(() => {
          this.setUser(undefined);
          this.cookieService.deleteCookie(COOKIE_ENUM.USER_DATA);
          this.router.navigate(['/login']);
        }),
        catchError((err) => {
          this.setUser(undefined);
          this.cookieService.deleteCookie(COOKIE_ENUM.USER_DATA);
          this.router.navigate(['/login']);
          return throwError(() => err);
        })
      );
  }

  setUser(loggedInUser: LoggedInUser | undefined) {
    const user = loggedInUser ? Object.assign(new LoggedInUser(), loggedInUser) : undefined;
    this.loggedInUser.next(user);
  }

  // getUser(): BehaviorSubject<LoggedInUser | undefined> {
  //   return this.loggedInUser;
  // }
  // getUser$(): Observable<LoggedInUser | undefined> {
  //   return this.loggedInUser.asObservable();
  // }

  getUser$(): Observable<LoggedInUser | undefined> {
    return this.loggedInUser.asObservable();
  }

  getCurrentUser(): LoggedInUser | undefined {
    return this.loggedInUser.value;
  }

  generateOtpForChangePasswordAsync(model: OtpSendRequest) {
    return this.http.post(this.getUrlSegment() + '/GenerateOtpForChangePasswordAsync', model, {
      withCredentials: true,
    });
  }

  confirmChangePasswordOtpAsync(model: confirmOtp) {
    return this.http.post(this.getUrlSegment() + '/ConfirmChangePasswordOtpAsync', model, {
      withCredentials: true,
    });
  }

  refreshToken() {
    return this.http.get<SingleResponseData<LoggedInUser>>(this.getUrlSegment() + '/refresh', {
      withCredentials: true,
    });
  }

  resetPassword(data: any): Observable<any> {
    return this.http.post<any>(`${this.getUrlSegment()}/password/reset`, data, {
      withCredentials: true,
    });
  }

  resetOtherPassword(data: any): Observable<any> {
    return this.http.post<any>(`${this.getUrlSegment()}/password/resetOther`, data, {
      withCredentials: true,
    });
  }

  changeUserActivationAsync(data: any): Observable<any> {
    return this.http.put<any>(`${this.getUrlSegment()}/activation`, data, {
      withCredentials: true,
    });
  }

  changeUserRoles(data: any): Observable<any> {
    return this.http.put<any>(`${this.getUrlSegment()}/users/roles`, data, {
      withCredentials: true,
    });
  }

  //   setPrivileges(privileges: any[]) {
  //   this.userPrivileges = privileges.map(p => p.fkPrivilegeId);
  // }

  // hasPrivilege(privilegeId: number): boolean {
  //   return this.userPrivileges.includes(privilegeId);
  // }

  getUserPrivileges(): number[] {
    const privileges = localStorage.getItem('userPrivileges');
    return privileges ? JSON.parse(privileges) : [];
  }

  hasPrivilege(privilegeId: number): boolean {
    const privileges = this.getUserPrivileges();
    return privileges.includes(privilegeId);
  }

  getActiveRegisterLookup(): Observable<Lookup[]> {
    return this.http
      .get<ListResponseData<Lookup>>(this.urlService.URLS.LOOKUP + '/' + 'Active', {
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<Lookup>) => {
          return of(response.data);
        })
      );
  }

    getAllRegisterLookup(): Observable<Lookup[]> {
    return this.http
      .get<ListResponseData<Lookup>>(this.urlService.URLS.LOOKUP , {
        withCredentials: true,
      })
      .pipe(
        switchMap((response: ListResponseData<Lookup>) => {
          return of(response.data);
        })
      );
  }


  initUserFromCookie() {
    const user = this.cookieService.getCookie(COOKIE_ENUM.USER_DATA);
    if (user) {
      this.setUser(user);
    }
  }

  loadUserFromCookie(): LoggedInUser | undefined {
    const userData = this.cookieService.getCookie(COOKIE_ENUM.USER_DATA);
    if (!userData) return undefined;

    try {
      const parsed = typeof userData === 'string' ? JSON.parse(userData) : userData;

      const user = Object.assign(new LoggedInUser(), parsed);
      this.loggedInUser.next(user);
      return user;
    } catch {
      return undefined;
    }
  }

  handleUnauthorized() {
    this.setUser(undefined);
    this.router.navigate(['/login']);
  }

  private hasTriedRefresh = false;

  tryRefreshOnStartup(): Observable<any> {
    if (this.hasTriedRefresh) return of(null);

    this.hasTriedRefresh = true;

    return this.refreshToken();
  }
}
