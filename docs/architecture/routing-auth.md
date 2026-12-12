# Routing, guards, resolvers, auth, SignalR

## Routing — one flat file

`src/core/routes/app.routes.ts` (~1070 lines) is the **only** routes file. No feature
route files, no `loadChildren`; every page is a lazy `loadComponent` of a standalone
component (~104 entries). Structure:

- `''` → redirect to `login`.
- `''` + `canActivate: [authGuard]` → `MainLayoutComponent`
  (`src/shared/layout/main/main-layout/`) — nearly all pages are children; default child
  redirects to `home-page-review`.
- `''` → `AuthLayoutComponent` (`src/shared/layout/auth/auth-layout/`) with `login`
  (`guestGuard`) and `about-us`.
- `about-us` exists in both layouts; the main-layout copy uses
  `canMatch: [authenticatedMatchGuard]` so guests fall through to the auth-layout copy.
- `404`/`403`/`401` → `src/shared/{not-found,forbidden,unauthorized}`; `**` → `404`.

Route `data` keys: `roles`, `denyReadOnly`, `privilegeId`, `accountKey`, `titleKey`
(the last two let one component serve multiple routes). Resolver output lands in
`data.list` / `data.data` / `data.accountData`; `BaseListComponent` expects
`data['list']` shaped `{list, paginationInfo}`.

## Guards (`src/core/guards/`)

- `authGuard` — no `eservice_user_data_int` cookie → `/login`; rebuilds user from cookie if
  missing; checks `data.privilegeId` via `authService.hasPrivilege` (fail → `/401`);
  `denyReadOnly` + READ_ONLY role → `/final-orders`.
  ⚠️ It does **not** actually compare user roles against `data.roles` (only rejects
  APPLICANT), and child routes with `data.roles` but no own `canActivate` are not re-checked.
- `guestGuard` — logged-in user → `/officer-home`.
- `authenticatedMatchGuard` (`CanMatchFn`) — matches only with a session, never redirects.
- `ResetTokenGuard` — class-based, appears unused.

## Resolvers (`src/core/resolvers/`)

~55 functional `ResolveFn`s grouped by domain (`lookups/`, `services/{exhibition,meetings,
summit,modification,cancellation}/`, `linked-accounts/`, `accounts/`, `settings/`…).
Typical: `cityResolver = () => inject(CityService).loadPaginated(new PaginationParams())`.
Detail pages read `:requestNumber` and call `getDetailsByRequestNumber`. Some use `forkJoin`.

## Auth flow

**Cookie-based JWT — no Authorization header, no token in JS storage.**

1. Backend sets cookie `eservice_user_data_int` (`COOKIE_ENUM.USER_DATA`,
   `src/core/enums/cookie-enum.ts`).
2. `CookieService` (`src/services/shared/cookie.service.ts`) decodes it with `jwt-decode`;
   role comes from the claim `http://schemas.microsoft.com/ws/2008/06/identity/claims/role`
   normalized by `RoleNormalizerService`. Helpers: `isEmployee()`, `isManager()`,
   `isGeneralManager()`.
3. `AuthService` (`src/services/auth/auth.service.ts`, extends `BaseCrudService`, base
   `/externalAuth`): `login()` POST `/login`, `logout()` GET (deletes cookie → `/login`),
   `refreshToken()` GET `/refresh`. User state = `BehaviorSubject<LoggedInUser>`
   (`getUser$()` / `getCurrentUser()`), hydrated by `initUserFromCookie()` in
   `AppComponent.ngOnInit`.
4. Login component (`src/features/auth/login/`) stores `FullName`, `FullNameAr`, `roles`,
   `lockoutEnd` in localStorage; routes ADMINISTRATOR → `admin-home`, else `officer-home`.
5. 401 handling and single-retry refresh live in `auth.interceptor.ts` (see data-layer doc).

**Roles**: `ROLES_ENUM` in `src/core/enums/roles-enum.ts` maps names to GUIDs
(ADMINISTRATOR, EMPLOYEE_LICENSE, DIRECTOR_OF_LICENSING_DEPARTMENT,
GENERAL_DIRECTOR_OF_LICENSING, READ_ONLY_USER, APPLICANT…). `ROLES_NAMES_ENUM`
(`EmpLic`/`ManLic`/`GenManLic`) doubles as SignalR group names. Page privileges:
`src/core/enums/privilege-to-page-enum.ts`; privileges are read from
`localStorage['userPrivileges']` (the login code that writes them is currently commented
out — verify before relying on `hasPrivilege`).

## SignalR notifications

`NotificationService` (`src/services/notification-service.ts`): hub at
`BASE_URL + '/notificationhub'`, `withCredentials`, auto-reconnect. Joins groups by role
name (`EmpLic`/`ManLic`/`GenManLic`) plus `Internal` and the profile id. Listens for
`ReceiveMessage`; invokes `GetUnreadCountByProfile`, `MarkAllAsReadForProfile`,
`GetLastThreeForProfile`. Exposes `notification$`, `unreadCount$`, `lastThree$`.
Started from the header component (`src/shared/layout/core-layout/header/header.component.ts`).
Notifications page: `src/features/common/notifications/`.
