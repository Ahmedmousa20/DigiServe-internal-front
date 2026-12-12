import { inject, Inject, Injectable } from '@angular/core';
import { jwtDecode, JwtHeader } from 'jwt-decode';
import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { RoleNormalizerService } from './role-normalizer.service';

// Roles that only add one narrow job (view everything, extend invoices, update accounts data).
// Any other role is a main working role.
const ADD_ON_ROLES: readonly ROLES_ENUM[] = [
  ROLES_ENUM.READ_ONLY_USER,
  ROLES_ENUM.EXTEND_INVOICES_USER,
  ROLES_ENUM.UPDATE_ACCOUNTS_DATA_USER,
];

@Injectable({
  providedIn: 'root',
})
export class CookieService {
  roleNormalizer = inject(RoleNormalizerService);
  getCookie(name: COOKIE_ENUM): any | null {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    const token = match ? decodeURIComponent(match[2]) : null;
    return token ? this.decodeCookie(token) : null;
  }

  private decodeCookie(cookie: string): any {
    if (cookie) {
      return jwtDecode<JwtHeader>(cookie);
    }
    return null;
  }
  // getUserRole(): string[] | null {
  //   const token = this.getCookie(COOKIE_ENUM.USER_DATA);
  //   const role = token?.['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];

  //   return role;
  // }
  getUserRole(): ROLES_ENUM[] {
    const payload = this.getCookie(COOKIE_ENUM.USER_DATA);
    const roleClaim = payload?.['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];

    let roles: unknown[] = [];

    if (Array.isArray(roleClaim)) {
      roles = roleClaim;
    } else if (typeof roleClaim === 'string') {
      roles = [roleClaim];
    }

    return this.roleNormalizer.normalize(roles);
  }

  deleteCookie(name: string) {
    document.cookie = `${name}=; Max-Age=0; path=/;`;
  }

  deleteAllCookies() {
    document.cookie.split(';').forEach((c) => {
      const name = c.split('=')[0].trim();
      document.cookie = `${name}=; Max-Age=0; path=/;`;
    });
  }

  isEmployee(): boolean {
    const roles = this.getUserRole();
    return roles.includes(ROLES_ENUM.EMPLOYEE_LICENSE);
  }

  isManager(): boolean {
    const roles = this.getUserRole();
    return roles.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT);
  }

  isGeneralManager(): boolean {
    const roles = this.getUserRole();
    return roles.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING);
  }

  // The read-only role adds views (more statuses, all linked accounts) to whatever else the user
  // has. Checks the given roles, or the logged-in user's roles when none are given.
  hasReadOnlyRole(roles: readonly string[] = this.getUserRole()): boolean {
    return roles.includes(ROLES_ENUM.READ_ONLY_USER);
  }

  // Read-only restrictions apply only when the user has no main working role besides it: a user
  // with read-only plus another role keeps that role's permissions. Checks the given roles, or
  // the logged-in user's roles when none are given.
  hasOnlyReadOnlyRole(roles: readonly string[] = this.getUserRole()): boolean {
    return (
      this.hasReadOnlyRole(roles) &&
      roles.every((role) => ADD_ON_ROLES.includes(role as ROLES_ENUM))
    );
  }

  // Extending expired invoices is open to holders of the extend invoices role only
  canExtendInvoices(): boolean {
    return this.getUserRole().includes(ROLES_ENUM.EXTEND_INVOICES_USER);
  }

  // True when extending expired invoices is the user's only job: it is their single role
  isExtendInvoicesUser(): boolean {
    const roles = this.getUserRole();
    return roles.length === 1 && roles[0] === ROLES_ENUM.EXTEND_INVOICES_USER;
  }

  // Updating external accounts data is open to holders of the update accounts data role only
  canUpdateAccountsData(): boolean {
    return this.getUserRole().includes(ROLES_ENUM.UPDATE_ACCOUNTS_DATA_USER);
  }

  // True when updating accounts data is the user's only job: it is their single role
  isUpdateAccountsDataUser(): boolean {
    const roles = this.getUserRole();
    return roles.length === 1 && roles[0] === ROLES_ENUM.UPDATE_ACCOUNTS_DATA_USER;
  }
}
