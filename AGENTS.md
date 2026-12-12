# AGENTS.md

This file provides guidance to AGENTS Code (AGENTS.ai/code) when working with code in this repository.

## Project

Internal back-office portal (Angular 19, standalone components) for SCEGA licensing staff:
employees review/decide on event & exhibition license requests; admins manage lookups, users,
roles, and linked accounts. Arabic/English with RTL. PRs target the `dev` branch.

## Commands

```bash
npm ci --legacy-peer-deps      # install (CI uses this flag; plain npm i may fail)
npm start                      # dev server on http://localhost:8003 (NOT 4200)
npm run build                  # production build (CI runs this on Node 22)
npm run watch                  # dev build --watch
npm test                       # Karma/Jasmine (specs are mostly CLI stubs)
ng test --include='**/name.spec.ts'   # single spec file
npm run format                 # Prettier over src/
```

- No lint target. Formatting: Prettier (single quotes, width 100, es5 trailing commas).
- Deploy: `scripts\frontend\deploy.cmd` (Windows → IIS over SSH; `-BuildOnly` to just verify
  the build). Server keeps its own `resources/environment.json` and `web.config`.
- Backend env selection is runtime, not build-time: edit `src/resources/environment.json`
  (`BASE_ENVIRONMENT` picks a key from `ENVIRONMENTS_URLS`). There are no Angular
  `environment.ts` files.

## Architecture in one paragraph

A feature folder under `src/features/` contains **only standalone components**. Everything
else lives in a parallel tree keyed by domain: model in `src/shared/models/`, service in
`src/services/`, cast-response interceptor in `src/interceptors/`, resolver in
`src/core/resolvers/`, endpoint constant in `src/core/constants/endpoints.ts`, route in the
single flat routes file `src/core/routes/app.routes.ts` (~104 lazy `loadComponent` entries,
no feature route files), and i18n keys in `public/assets/i18n/{en,ar}.json`. CRUD pages
extend `BaseListComponent`/`BasePopupComponent` from `src/core/abstracts/base-components/`;
services extend `BaseCrudService`; models extend `BaseCrudModel` (active-record style,
resolved via `ServiceRegistry`). HTTP casting/mapping is done by the **cast-response**
library (`@CastResponse`, `@InterceptModel`) — see docs below before touching any
model/service pair.

## Docs (read on demand, not all at once)

| Doc                                     | Read when                                                                             |
| --------------------------------------- | ------------------------------------------------------------------------------------- |
| `docs/architecture/overview.md`         | Orienting: directory map, tech stack, path aliases                                    |
| `docs/architecture/data-layer.md`       | Touching services, models, interceptors, HTTP, config/URLs                            |
| `docs/architecture/routing-auth.md`     | Routes, guards, resolvers, auth/cookie/roles, SignalR                                 |
| `docs/architecture/ui-patterns.md`      | Base list/popup pages, dialogs, i18n/RTL, styling                                     |
| `docs/architecture/adding-a-feature.md` | Step-by-step checklist for a new CRUD page or request type                            |
| `docs/architecture/gotchas.md`          | **Always skim before renaming/importing** — misspelled real names, dead code, hazards |

## Critical conventions

- **Path aliases** (`tsconfig.json`): `@/models`, `@/services`, `@/abstracts`, `@/enums`,
  `@/constants`, `@/guards`, `@/resolvers`, `@/utils`, `@/validators`, `@/pipes`,
  `@/components`, `@/model-interceptors`, `@/http-interceptors`, `@/contracts`, `@/mixins`,
  `@/configs`, `@/routes`, `@/types`, `@/features`. Prefer these over deep relative imports.
- Many existing folder/file names are **misspelled** (`genaric-search`, `pinding-list`,
  `Econnomic`, `Role.sevice.ts`, files with a space before `.ts`). Keep the existing
  spelling when importing; do not "fix" names unless asked (see gotchas doc).
- All components are standalone (no NgModules); DI via `inject()`. State is RxJS
  BehaviorSubjects, not signals (signals only in the two home dashboards).
- UI: PrimeNG 19 (Aura) for widgets/tables; Angular Material **only** for `MatDialog`;
  Tailwind 4 utility classes; global tokens in `src/styles.scss`, RTL overrides in
  `src/rtl.scss`.
- `experimentalDecorators` + `useDefineForClassFields: false` are required by cast-response;
  model fields use `declare`. Do not change these tsconfig flags.
- SSR files exist (`server.ts`, `main.server.ts`) but SSR is **not wired up** (no express
  dependency, no angular.json server target). Treat the app as browser-only; `window`,
  `document`, `localStorage` are used freely.
