# Gotchas & landmines

Skim this before renaming, importing, or "cleaning up" anything.

## Misspelled names that are load-bearing

These are the **real, current** spellings. Use them verbatim in imports; renaming breaks
references across the flat routes file and deep relative imports.

- Folders: `src/shared/genaric-search`, `geniric-astric`, `geniric-checkbox`,
  `geniric-status-icon`, `src/shared/breed-crumb`, `src/services/Econnomic`,
  `core/resolvers/accounts/sepeakers`, `features/employees/pages/orders/pinding-list`,
  `features/employees/pages/Cancellation/cancle-request`,
  `emp-linked-account/speakers-registratiom-details`,
  `admin/linked-accounts/hosting-venues-registratiom-details`,
  `employees/shared/shared-accounts-desicion-section`,
  `shared-meeting-component/user-deatils-modal`,
  `forum/shared/conference-participants copy` (yes, a dir with " copy" in the name).
- Files: `services/auth/Role.sevice.ts`, `services/setting/exeption-log-service.ts`,
  `resolvers/services/modification/acompanying-*.ts`,
  `interceptors/services/internships/new/interhship-read-model.Interceptor.ts`,
  `interceptors/model-interceptors/Economics/CategoryInteceptor.interceptor.ts`.
- **Files with a space before `.ts`** (they compile; don't be surprised):
  `src/core/enums/Decision .ts`, `src/shared/models/shared/{NoteTemplate,ReplyMessage,TakeDecision} .ts`,
  `src/shared/models/shared/Services/take-decision.service .ts`,
  `src/shared/models/features/orders/linked-account/linked-account .ts`,
  `src/services/home/applicant-inbox-request-statistics.service .ts`.
- Identifiers/i18n: `DICISION_ENUM`, keys `REQUEST_DEATAILS`, `EMP_PRIVWE`.
- Casing is mixed everywhere (`Economic/` vs kebab-case; class `gatheringRequestDecisionComponent`).

## Stray/dangerous imports (don't copy, don't "fix" without care)

- `src/features/employees/pages/exhibition/introductory/introductory-preview/informative-decision/informative-decision.component.ts`
  imports `{ app }` from `server.ts` (the Express file) — unused but hazardous; never
  replicate.
- `src/core/constants/endpoints.ts` line 1: stray
  `import { C } from '@angular/cdk/scrolling-module.d-ud2XrbF8'`.
- Login component and `account-router.service.ts` import `debug` from `'node:console'`.
- Three files import the internal chunk `'@angular/material/dialog.d-B5HZULyo'` instead
  of `'@angular/material/dialog'`.

## Dead / misleading code

- **SSR is not wired up.** `server.ts`, `main.server.ts`, `app.config.server.ts` exist,
  but `express` is not a dependency, angular.json has no server/ssr target, and
  `provideClientHydration` is commented out. The app is browser-only; deploy is static
  IIS (`scripts/frontend/`).
- `chart.js` — dependency, never imported. `crypto-js` / `src/services/encryption.service.ts`
  (exports `encryptJson` with a hardcoded key/IV) — never imported.
- `src/core/inits/language-init.factory.ts` — defined, never used.
- `ResetTokenGuard` — appears unused.
- `src/core/{control-value-accessors,animations,http-contexts}/` — empty.
- `npm run json:server` points at `db/db.json`, which doesn't exist.
- README.md is Angular CLI boilerplate; its port 4200 is wrong (dev server = **8003**).
- `src/services/payment/payment.service.ts` exports class **`InvoiceService`** (filename
  ≠ class name). It re-issues invoices for linked accounts; there is no payment-gateway
  flow in this app.

## Behavioral traps

- `AppComponent.ngOnInit` overrides `BaseAppComponent` **without calling `super`**, so the
  base's scroll-to-top-on-navigation and `setLoggedInUser` never run.
- `authGuard` doesn't actually enforce `data.roles` (only rejects APPLICANT), and child
  routes with `data.roles` but no own `canActivate` are unchecked. Don't assume role data
  on a route means it's enforced.
- Privileges come from `localStorage['userPrivileges']`, but the login code writing them
  is commented out — `hasPrivilege` checks may be vacuous.
- Side-menu items carry `privilegeId`, but no template uses it.
- Model active-record methods (`model.save()`) need the service to be constructed first
  (registry fills on service instantiation) — inject the service in the page/resolver.
- `@/inits/*` path alias is broken (maps to a directory without `/*`).
- i18n drift: `GENERAL` exists only in en.json, `HOME_PAGE_REVIEW` only in ar.json —
  always edit both files.
- Two registries exist (`ServiceRegistry` auto vs `FactoryService` manual) — see
  data-layer.md; don't confuse them.
- `about-us` is deliberately routed twice (main layout with `canMatch`, auth layout
  fallback) — not a duplicate to remove.

## Install/build quirks

- `npm ci --legacy-peer-deps` — the flag is required (CI uses it).
- Component SCSS budget: error at 15 kB per component style.
- Karma test target only includes `src/styles.scss` (not the shared-styles package or
  rtl.scss).
