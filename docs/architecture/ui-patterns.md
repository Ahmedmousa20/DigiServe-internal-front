# UI patterns: base pages, dialogs, i18n/RTL, styling

## Two page archetypes

### 1. CRUD list + popup (admin/lookups style)

List page extends `BaseListComponent<Model, PopupComponent, Service, Filter>`
(`src/core/abstracts/base-components/base-list/`, ~476 lines). It provides: paginated data
from `route.snapshot.data['list']`, search/reset, paging, delete-with-confirm, Excel export
(xlsx, RTL sheet in Arabic), breadcrumbs. Subclass overrides:
`service`, `initListComponent()`, `getBreadcrumbKeys()`, `openDialog()`
(→ `openBaseDialog(Popup, model, viewMode, ...)`), `mapModelToExcelRow()`.
Template: PrimeNG `p-table` + `p-paginator`.

Popup extends `BasePopupComponent<Model>`
(`src/core/abstracts/base-components/base-popup/`, ~585 lines): a MatDialog form popup.
The form comes from `model.buildForm()`; saving runs the `save$` pipeline
`beforeSave → prepareModel → model.save() → afterSave`. Includes file-upload helpers and
computes dialog `direction` for RTL.

Reference implementation: `src/features/admin/lookups/city/` (city-list + city-popup).

### 2. Request-decision workflow pages (employees)

Not based on the base classes. Pattern:
`src/features/employees/pages/<category>/<type>/{<type>-preview|new}/<type>-request-decision`
plus `modification/<type>-modification-request-decision`. Categories: exhibition
(commercial, consumptive, introductory, awareness…), forum (conference, seminar,
accompanying-*), meeting (workshop, lecture, gathering, internships), Cancellation.

These pages read resolver data from `snapshot.data['list']` and compose shared sections:

- `src/features/employees/shared/shared-decision-section/` —
  `SharedDecisionSectionComponent`: the standard Approve/Return/Reject block. Inputs
  include `requestNumber` and `translationPrefix` (each module supplies its own
  `<PREFIX>.DECISION_*` i18n keys); outputs `onCancel`/`onSubmit`/`onDecisionChange`.
  Auto-loads note templates (`NoteTemplateService`), submits via `TakeDecisionService`.
  Has its own README/QUICKSTART inside the folder. Used by 10+ decision pages — prefer it
  over hand-written decision HTML.
- `src/features/employees/pages/meeting/shared-meeting-component/` — `take-decision`,
  `audit-history-tab`, `decision-log-tab`, `pill-payment-tab`, `request-info`, etc.
- `src/features/employees/pages/exhibition/shared/order-data-shared/` — `basic-data`,
  `date`, `place`, `attendance`, `event-manager`.

Inbox/list pages: `src/features/employees/pages/orders/` (`pending-list-container`,
`pinding-list` [sic], `final-orders`, `visa-list`).

## Dialogs, alerts, toasts

- All popups/alerts use **Angular Material `MatDialog`** (the only Material usage).
  `AlertService` and `ConfirmationService` (`src/services/shared/`) open the dialogs in
  `src/core/abstracts/base-components/{alert-dialog,confirmation-dialog}/`.
- Toasts: `ToastService` + PrimeNG `MessageService`; `<app-toaster>` sits in the root
  app template. Spinner: `SpinnerService` + `<app-spinner>` (driven by the loading
  interceptor).

## Shared widgets, directives, pipes, validators

- Widgets (`src/shared/`): `components/page-breadcrumb` (current breadcrumb; `breed-crumb/`
  is the older one), `file-upload/` (FileUploadComponent + single/multi previews +
  view-file-popup; `examples/` has demos), `empty-state/{table,invoice}-empty-state`,
  `validation-message/`, `notes-request-modal/`, `report-after-event-modal/`,
  `responsible-person/`, misspelled generics `genaric-search/`, `geniric-astric/`,
  `geniric-checkbox/`, `geniric-status-icon/`.
- Directives: `arabic-only`, `english-only`, `input-restriction`
  (`[appInputRestriction]="'number'|'decimal'|…"`), `required-marker`.
- Pipes: `SafeUrlPipe`, `appointment-12h`, `arabic-date`.
- Validators (`@/validators`): `CustomValidators` (`defaultLengths` like
  `ARABIC_NAME_MAX: 250`; `pattern('AR_NUM'|'ENG_NUM'|…)`), `fromBeforeToValidator`.

## i18n & RTL

- @ngx-translate 16; loader reads `/assets/i18n/{lang}.json`
  (`public/assets/i18n/en.json`, `ar.json`, ~2850 lines each). Default lang `en`.
- Keys: ~99 top-level UPPER_SNAKE namespaces per page/feature (`COMMON`, `CITIES_PAGE`,
  `SIDE_MENU`, `INFORMATIVE_MOD`, …). Backend error keys map to `COMMON.<messageKey>`.
  **Always add new keys to BOTH files** (drift already exists: `GENERAL` en-only,
  `HOME_PAGE_REVIEW` ar-only).
- `LanguageService` (`src/services/shared/language.service.ts`): persists
  `localStorage['LANGUAGE']`, exposes `languageChanged$`, and bilingual field helpers
  `getLocalizedValueArAndEn(item, 'name')` (reads `nameEn`/`nameAr`).
- RTL switching: header component sets `document.documentElement.dir/lang` and PrimeNG
  datepicker locale. CSS overrides in `src/rtl.scss` (`html[dir='rtl']` rules for drawer,
  dialogs, paginator, arrows). Templates also use Tailwind `rtl:` variants. `main.ts`
  registers the `ar` locale.

## Styling

Load order (angular.json): `@3p-dga-style/shared-styles` (company package that pulls in
Tailwind 4) → `src/styles.scss` (~783 lines of CSS custom-property design tokens) →
`src/rtl.scss`. Component styles are SCSS; production budget for a single component style
is 12–15 kB, so keep component SCSS thin and use tokens/Tailwind utilities.
