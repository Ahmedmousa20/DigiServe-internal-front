# Overview

Internal back-office portal for SCEGA licensing. Two audiences: **licensing employees**
(review, decide on, and modify event/exhibition license requests) and **admins** (lookups,
users, roles, linked accounts). Bilingual ar/en with full RTL support.

## Tech stack

| Concern | Choice |
|---|---|
| Framework | Angular 19.2, standalone components only, esbuild `application` builder |
| UI widgets | PrimeNG 19 (Aura theme); Angular Material for `MatDialog` only |
| Styling | Tailwind CSS 4 (via `@3p-dga-style/shared-styles` company package) + `src/styles.scss` tokens + `src/rtl.scss` |
| HTTP mapping | `cast-response` library (`@CastResponse`, `@InterceptModel`) |
| i18n | @ngx-translate 16, JSON files in `public/assets/i18n/` |
| Realtime | SignalR (`@microsoft/signalr`) notifications hub |
| Dates | moment + moment-hijri (Gregorian ⇄ Hijri conversion) |
| Excel export | `xlsx` (in `BaseListComponent.exportExcel`) |
| Tests | Karma/Jasmine (specs mostly untouched CLI stubs); CI only builds |

Unused-but-present: `chart.js` (never imported), `crypto-js`/`encryption.service.ts`
(never imported), SSR scaffolding (see gotchas).

## Directory map (src/)

```
core/            Framework-level building blocks
  abstracts/       BaseCrudService, BaseCrudModel, LookupBaseService,
                   base-components/ (BaseListComponent, BasePopupComponent, dialogs)
  app-configs/     app.config.ts (providers), translate-loader
  constants/       endpoints.ts (~110 API paths), config.ts, file-upload.url.ts
  enums/           ~45 enums (roles GUIDs, cookies, localStorage keys, view modes…)
  guards/          authGuard, guestGuard, authenticatedMatchGuard
  inits/           config.init.ts (loads environment.json before bootstrap)
  mixins/          RegisterServiceMixin, HasServiceMixin, ClonerMixin, OnDestroyMixin
  contracts/       Interfaces behind the bases/mixins
  resolvers/       ~55 functional resolvers, grouped by domain
  routes/          app.routes.ts — THE single flat routes file
  utils/           general-helper.ts (Hijri/date utils), custom-prototypes.ts
features/        Standalone COMPONENTS ONLY (no services/models/routes inside)
  admin/           lookups CRUD, users, roles, linked-accounts, settings
  employees/       pages/ (request decision workflows, orders inbox), shared/
  home/            admin-home, officer-home dashboards (signal counters)
  auth/ user/ common/  login, profile, notifications, static pages
interceptors/    HTTP interceptors + cast-response model interceptors (3 sibling trees)
services/        All injectable services (auth, lookups, features, shared, payment…)
shared/          Layouts, reusable components, directives, pipes, validators,
  models/          ALL domain models live here (not in features)
resources/       environment.json — runtime config, copied as asset
```

## Key architectural fact: the parallel tree

One domain entity = one slice across seven trees. For `City`:

| Piece | Path |
|---|---|
| Component(s) | `src/features/admin/lookups/city/` (list + popup) |
| Model | `src/shared/models/features/lookups/city/city.ts` (+ `city-filter.ts`) |
| Service | `src/services/lookups/city.service.ts` |
| Model interceptor | `src/interceptors/model-interceptors/lookups/city.interceptor.ts` |
| Resolver | `src/core/resolvers/lookups/city.resolver.ts` |
| Endpoint | `CITIES` in `src/core/constants/endpoints.ts` |
| Route + i18n | `path: 'city'` in `app.routes.ts`; `CITIES_PAGE.*` in both i18n files |

See `adding-a-feature.md` for the checklist.

## Path aliases (tsconfig.json)

`@/models` `@/services` `@/abstracts` `@/mixins` `@/contracts` `@/enums` `@/constants`
`@/configs` `@/guards` `@/resolvers` `@/routes` `@/utils` `@/types` `@/validators`
`@/pipes` `@/components` (= src/shared/components) `@/http-interceptors`
`@/model-interceptors` `@/features`. (`@/inits/*` is broken — maps to a dir without `*`.)
Many older files still use deep relative imports; prefer aliases in new code.

## Runtime configuration

No Angular environment files. `src/core/inits/config.init.ts` runs an app initializer that
fetches `resources/environment.json`, merges it into `CONFIG`
(`src/core/constants/config.ts`), then `UrlService.prepareUrls()` builds
`URLS[key] = BASE_URL + '/' + EndPoints[key]`. Switch backends by editing
`BASE_ENVIRONMENT` in the JSON. Deploys keep the server's copy of this file.
