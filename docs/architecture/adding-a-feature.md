# Checklist: adding a new entity / page

Use `City` as the reference slice (paths in `overview.md`). Copy an existing sibling of
the same kind rather than writing from scratch — conventions live in the code, not in
generators.

## A. New CRUD entity (lookup/admin style)

1. **Endpoint** — add key to `EndPoints` in `src/core/constants/endpoints.ts`
   (relative path; `UrlService` prefixes `BASE_URL`).
2. **Model** — `src/shared/models/<area>/<entity>/<entity>.ts`:
   extend `BaseCrudModel<T, TService>`, set `$$__service_name__$$`, use `declare` fields,
   implement `buildForm()`. Add `<entity>-filter.ts` if the list filters.
3. **Interceptor** — `src/interceptors/model-interceptors/<area>/<entity>.interceptor.ts`
   implementing `ModelInterceptorContract<T>` (`send` strips client-only fields, `receive`
   enriches). Wire it on the model with `@InterceptModel({ send, receive })`.
4. **Service** — `src/services/<area>/<entity>.service.ts`: extend `BaseCrudService<T>`,
   `@CastResponseContainer` with `$default` and `$pagination` (see data-layer.md),
   `serviceName` matching the model, `getUrlSegment()` returning `URLS.<KEY>`.
5. **Resolver** — `src/core/resolvers/<area>/<entity>.resolver.ts`:
   `() => inject(Service).loadPaginated(new PaginationParams())`.
6. **Components** — `src/features/admin/<area>/<entity>/`:
   `<entity>-list/` extending `BaseListComponent` and `<entity>-popup/` extending
   `BasePopupComponent`. Components only — no services/models inside features/.
7. **Route** — add to `src/core/routes/app.routes.ts` under the MainLayout children:
   `{ path: '<entity>', loadComponent: () => import('...'), resolve: { list: resolver } }`
   plus any `data` (`privilegeId`, `denyReadOnly`).
8. **i18n** — add `<ENTITY>_PAGE.*` namespace to **both** `public/assets/i18n/en.json`
   and `ar.json`.
9. **Menu** — if it needs a side-menu entry: `src/shared/layout/main/side-menu/`.

## B. New request-decision page (employees workflow)

Copy the closest existing type under
`src/features/employees/pages/<category>/<type>/…-request-decision/`. Compose from the
shared building blocks instead of duplicating markup:

- Decision block: `SharedDecisionSectionComponent`
  (`src/features/employees/shared/shared-decision-section/` — see its README/QUICKSTART).
  Pass `translationPrefix` and add `<PREFIX>.DECISION_*` keys to both i18n files.
- Tabs/sections: `shared-meeting-component/` (audit history, decision log, payment tab,
  request info) and `exhibition/shared/order-data-shared/` (basic-data, date, place…).

Then: resolver in `src/core/resolvers/services/<category>/`, model interceptor in
`src/interceptors/services/<type>/`, route with `:requestNumber` param, i18n namespace.

## Verify

```bash
npm run build          # CI gate — this must pass
npm start              # http://localhost:8003
npm run format         # before committing
```

Check both languages (toggle in header — verifies RTL and the ar.json keys) and that the
list actually returns class instances (if rows are plain objects, a cast-response link is
broken: decorator, `serviceName` mismatch, or interceptor wiring).
