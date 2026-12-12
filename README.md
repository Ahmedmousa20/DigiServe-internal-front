# E-Service Internal

The SCEGA back-office portal for reviewing licensing applications, managing applicants and organizations, and administering the licensing system. It connects to the shared E-Service Back API and supports English and Arabic with right-to-left layouts.

## What staff can do

| Area | Features |
| --- | --- |
| Licensing inbox | Pending and completed requests, server-side search, filters and pagination, request details and attachment previews |
| License review | Review exhibitions, meetings, workshops, lectures, gatherings, seminars, conferences, forums, internships, and other configured event types. Handle modifications, cancellations, and visa attestation where supported |
| Decisions | Approve, return, or reject requests with notes and templates. Review request details, payment data, decision logs, and audit history. Officers can edit selected fields in supported workflows |
| Account management | Review linked-account registrations and profile changes for companies, government entities, venues, speakers, professional associations, charities, and training centers. Review expired registration invoices |
| System administration | Manage internal and external users, roles, account-type privileges, geographic and service lookups, economic classifications, live events, non-objection entities, and system settings |
| Operations | Administrator and officer dashboards, final orders, customer-service requests, exception logs, in-app notifications, and Excel export for supported lists |

## Architecture

- **UI.** Angular 19.2 standalone components, TypeScript, RxJS, PrimeNG 19 (Aura), Angular Material dialogs, Tailwind CSS 4, SCSS, and shared DGA styles. ngx-translate loads Arabic and English dictionaries. Moment and moment-hijri handle Gregorian and Hijri dates.
- **Routing.** [The route table](src/core/routes/app.routes.ts) lazy-loads pages. Guards restore sessions and apply configured route privileges or read-only restrictions. Resolvers preload dashboard, list, lookup, and request data.
- **Data layer.** `BaseCrudService`, `BaseCrudModel`, and `ServiceRegistry` support CRUD and active-record-style model calls. `cast-response` hydrates API DTOs into model instances. Endpoint constants and HTTP interceptors centralize URLs, credentials, loading state, and session refresh.
- **Reusable workflows.** Base list and popup components handle paging, search, dialogs, and exports. The [shared decision section](src/features/employees/shared/shared-decision-section/README.md) standardizes reviewer actions. The [file uploader](src/shared/file-upload/README.md) supports validation, staged uploads, and read-only previews.
- **Sessions and notifications.** The API issues cookie-based JWT sessions and enforces server-side permissions. SignalR delivers role- and profile-scoped notifications with unread counts.

## Run locally

Use Node.js 22, the npm version bundled with it, and an E-Service Back instance.

```bash
npm ci --legacy-peer-deps
npm start
```

Open [localhost:8003](http://localhost:8003). The app loads `resources/environment.json` at startup. In [the source configuration](src/resources/environment.json), set `BASE_ENVIRONMENT` to a key in `ENVIRONMENTS_URLS`. With the API running on port 5000, use `http://localhost:5000` for that key and `api` for `API_VERSION`. Use the same hostname for the portal and API during local testing, and allow the portal origin in the API's CORS configuration. For deployed builds, supply the appropriate runtime JSON in the site’s `resources/` directory.

| Command | Purpose |
| --- | --- |
| `npm run build` | Production build under `dist/scega-internal-frontend/` |
| `npm run watch` | Development build in watch mode |
| `npm test` | Karma and Jasmine unit tests |
| `npm run format` | Format source files with Prettier |

The application is a browser SPA. Serve the browser build with an `index.html` fallback for deep links. The source contains an Angular CI build and Windows/IIS deployment tooling. [Deployment guide](scripts/frontend/deploy.md)

## Developer guide

| Path | Responsibility |
| --- | --- |
| `src/features/` | Authentication, dashboards, application review, administration, and user pages |
| `src/core/` | Routing, guards, resolvers, configuration, endpoint contracts, and base classes |
| `src/services/` and `src/interceptors/` | Domain API calls and response mapping |
| `src/shared/` | Shared models, UI, dialogs, file upload, and validators |
| `public/assets/i18n/` | Arabic and English translation dictionaries |

See the [architecture overview](docs/architecture/overview.md), [data layer](docs/architecture/data-layer.md), [routing and sessions](docs/architecture/routing-auth.md), [UI patterns](docs/architecture/ui-patterns.md), and [guide to adding a feature](docs/architecture/adding-a-feature.md).

The companion repositories are `eservice-external` for the applicant portal and `eservice-back` for the ASP.NET Core API, persistence, and workflow engine integration.
