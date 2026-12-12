# Data layer: services, models, cast-response

Read this before touching any service, model, or interceptor. The HTTP layer is built on
the **cast-response** library, which maps raw JSON to model class instances and runs
send/receive hooks. Breaking one link (decorator, registration, interceptor) silently
yields plain objects instead of models.

## BaseCrudService (`src/core/abstracts/base-crud-service.ts`)

`BaseCrudService<Model, PK = number>` — every domain service extends it. Subclasses supply:

- `serviceName` (string) — the registry key; must match the model's `$$__service_name__$$`.
- `getUrlSegment()` — usually `this.urlService.URLS.SOME_KEY`.

Provided methods (all `withCredentials: true`):

| Method | HTTP | Notes |
|---|---|---|
| `load()` | GET segment | unwraps `.data` |
| `loadPaginated(params, filter)` | POST `{segment}/pagination` | filter = body, `PaginationParams` = query string; casts with `$pagination` |
| `loadPaginatedSP()` | POST `{segment}/get-with-paging-sp` | stored-procedure variant |
| `create(model)` / `update(model)` | POST / PUT | `@HasInterception` + `@InterceptParam()` → runs interceptor `send` |
| `getById(id)` / `delete(id)` | GET / DELETE | |

Response wrappers: `src/shared/models/shared/response/` — `SingleResponseData`,
`ListResponseData`, `PaginatedListResponseData`, `PaginatedList {list, paginationInfo}`.

`LookupBaseService` (`src/core/abstracts/lookup-base.service.ts`) adds `getLookup()` etc.
with a `$lookup` cast container.

## Canonical service

```ts
@CastResponseContainer({
  $default: { model: () => City },
  $pagination: { model: () => PaginatedList<City>, unwrap: 'data', shape: { 'list.*': () => City } },
})
@Injectable({ providedIn: 'root' })
export class CityService extends BaseCrudService<City> {
  override serviceName = 'CityService';
  override getUrlSegment() { return this.urlService.URLS.CITIES; }
}
```

## Models (`src/shared/models/`)

Models extend `BaseCrudModel<T, Service>` (active record: `save()`, `create()`, `update()`,
`delete()` proxy to the service found in `ServiceRegistry`). Pattern:

```ts
const { send, receive } = new CityInterceptor();
@InterceptModel({ send, receive })
export class City extends BaseCrudModel<City, CityService> {
  override $$__service_name__$$ = 'CityService';   // must match service.serviceName
  declare nameAr: string;                           // declare, not =, because
  declare nameEn: string;                           // useDefineForClassFields: false
  buildForm(controls = true) { ... }                // popup forms come from here
}
```

- Models expose `getName()` switching `name`/`nameAr` by current language.
- Filters are separate classes (e.g. `city-filter.ts`) used as `loadPaginated` bodies.

## Model interceptors (cast-response)

`ModelInterceptorContract<T>` with two hooks:

- `send(model)` — strip client-only/computed fields before POST/PUT.
- `receive(model)` — enrich after casting (e.g. compute Hijri dates via
  `convertDate(..., 'g', 'h')` in `src/interceptors/services/informative/informative.interceptor.ts`).

Registered **on the model class** via `@InterceptModel({ send, receive })`, not in DI.
One global `GeneralInterceptor` (`src/interceptors/model-interceptors/general-interceptor.ts`,
registered via `provideInterceptors` in app.config) strips `$$__service_name__$$` and
audit-name fields from every outgoing model.

Interceptors are spread across **three sibling trees** (historical, keep as-is):
- `src/interceptors/model-interceptors/**` — lookups, auth, setting, orders, master
- `src/interceptors/services/**` — request types (informative, workshops, conference, …)
- `src/interceptors/{payment,setting,home,event-report}/` — misc at root

## Service registries (two — know which one you need)

1. `ServiceRegistry` (`src/services/service-registry.ts`) — a Map, auto-filled:
   `RegisterServiceMixin` makes every `BaseCrudService` register itself under `serviceName`
   in a microtask after construction. Models resolve their service here.
2. `FactoryService` (`src/services/factory-service.ts`) — manual, capitalized names.
   In practice only `LanguageService` registers; models call
   `FactoryService.getService('LanguageService')` for localized names.

⚠️ A model's service must have been **injected somewhere** (resolver, component) before the
model's active-record methods work — registration happens on service construction.

## HTTP interceptors (`src/interceptors/http-interceptors/`, functional)

| Interceptor | Behavior |
|---|---|
| `loading.interceptor.ts` | Spinner around every request. Opt out with header `X-Skip-Loading` or URL containing `/skip-loading` |
| `auth.interceptor.ts` | `withCredentials` for API URLs; on 401 (except login/refresh/logout) calls `refreshToken()` and retries once; 401 from refresh → `handleUnauthorized()`; 429 → `messageKey = 'TOO_MANY_REQUESTS'` |
| `utc-date.interceptor.ts` | Appends `Z` to `creationDate`/`lastUpdateDate` without timezone (works around .NET `DateTimeKind.Unspecified`) |

## Endpoints & URLs

- Add the relative path to `EndPoints` in `src/core/constants/endpoints.ts`.
- `UrlService.prepareUrls()` prefixes `BASE_URL` unless the path already starts with
  `http/https`. Access as `this.urlService.URLS.MY_KEY`.

## tsconfig constraints (do not change)

`experimentalDecorators: true` and `useDefineForClassFields: false` are required by
cast-response's decorators; model fields must use `declare` to avoid field-initialization
clobbering cast values. TS is `strict` with `strictTemplates`.
