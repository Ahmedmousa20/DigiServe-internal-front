import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // angular common module
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslatePipe } from '@ngx-translate/core';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { InputTextModule } from 'primeng/inputtext';
import { Select, SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import {
  BaseListComponent,
  FilterEntry,
} from '@/abstracts/base-components/base-list/base-list.component';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { BaseLookupModel } from '@/features/admin/lookups/base-lookup-model';
import { EntityType } from '@/model-interceptors/master/service';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ApplicationInboxRequestFilter } from '@/models/features/applicationInboxRequest/applicationInboxRequest-filter';
import { userProfile } from '@/models/features/Login/Profile';
import { StatusSplitedbycommaService } from '@/models/shared/Services/splited-by-comma.service';
import { AuthService } from '@/services/auth/auth.service';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { ServiceService } from '@/services/features/service.service';
import { ProfileService } from '@/services/Login/Profile.service';
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { finalize } from 'rxjs';
import { RatingModule } from 'primeng/rating';
import { TabsModule } from 'primeng/tabs';
import { PickButtonComponent } from '../../shared-buttons/pick-button/pick-button.component';

@Component({
  selector: 'app-final-orders',
  standalone: true,
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    RouterModule,
    CommonModule,
    PaginatorModule,
    DatePickerModule,
    FormsModule,
    Select,
    TabsModule,
    FormsModule,
    RatingModule,
    TranslatePipe,
  ],
  templateUrl: './final-orders.component.html',
  styleUrl: './final-orders.component.scss',
  providers: [DatePipe],
})
export class FinalOrdersComponent extends BaseListComponent<
  ApplicationInboxRequest,
  any,
  ApplicationInboxRequestService,
  ApplicationInboxRequestFilter
> {
  //#region injects
  service = inject(ApplicationInboxRequestService);
  splitedbycomma = inject(StatusSplitedbycommaService);
  entityTypeService = inject(EntityTypeService);
  serviceService = inject(ServiceService);
  languageService = inject(LanguageService);
  datePipe = inject(DatePipe);
  profileService = inject(ProfileService);
  authService = inject(AuthService);
  localStorageService = inject(LocalStorageService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  statusScopeService = inject(InboxStatusScopeService);
  nav = inject(DynamicNavigationService);

  //#endregion

  //#region variables
  statuses: BaseLookupModel[] = [];
  services: BaseLookupModel[] = [];
  responsibleUsers: userProfile[] = [];
  entityTypes: EntityType[] = [];
  managerUsers: userProfile[] = [];
  generalManagerUsers: userProfile[] = [];
  cities: any[] = []; // SubLookup rows (subLookupAr/subLookupEn)
  regions: any[] = []; // Lookup rows of type REGION (lookupAr/lookupEn)
  locations: any[] = [];
  filterModel: ApplicationInboxRequestFilter = new ApplicationInboxRequestFilter();
  currentUser?: LoggedInUser;
  override dialogSize: any;
  APPLICATION_STATUS_ENUM = APPLICATION_STATUS_ENUM;

  isPicking = false;
  processOptions: { label: string; value: number }[] = [];

  // ✅ keep your maps/sets (old logic intact)
  private pickedCache = new Map<string, { userId: string; roleId: string | null }>();
  private pickingSet = new Set<string>();

  // ✅ NEW: persist picked requests per user (fix refresh)
  private readonly PICKED_STORAGE_KEY = 'binding_list_picked_v1';
  //#endregion

  //#region helpers
  getlookupPropName() {
    return this.isEnglish() ? 'name' : 'nameAr';
  }

  getStatusPropName() {
    return this.isEnglish() ? 'nameEn' : 'nameAr';
  }

  getRegionPropName() {
    return this.isEnglish() ? 'lookupEn' : 'lookupAr';
  }

  getCityPropName() {
    return this.isEnglish() ? 'subLookupEn' : 'subLookupAr';
  }

  getLocationName() {
    return this.isEnglish() ? 'nameEn' : 'nameAr';
  }

  getResponsibleUserPropName() {
    return this.isEnglish() ? 'fullNameEn' : 'fullNameAr';
  }
  getProcessName() {
    return this.isEnglish() ? 'processNameEn' : 'processNameAr';
  }
  isEnglish() {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  private readonly ROLE_RANK: Record<string, number> = {
    [ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING]: 1,
    [ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT]: 2,
    [ROLES_ENUM.EMPLOYEE_LICENSE]: 3,
  };

  private readonly STATUS_MIN_ROLE_RANK: Record<number, number> = {
    [STATUS_ENUM.PENDING_REQUEST_SELECTION]: this.ROLE_RANK[ROLES_ENUM.EMPLOYEE_LICENSE],
    [STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION]: this.ROLE_RANK[ROLES_ENUM.EMPLOYEE_LICENSE],
    [STATUS_ENUM.AWAITING_MANAGER_DECISION]:
      this.ROLE_RANK[ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT],
  };

  private getCurrentUserMainRoleId(): string | null {
    const roleIds = this.getCurrentUserRoleIds();

    const best = roleIds
      .map((id) => ({ id, rank: this.ROLE_RANK[id] }))
      .filter((x) => x.rank !== undefined)
      .sort((a, b) => a.rank - b.rank)[0];

    return best?.id ?? null;
  }

  private getCurrentUserRank(): number {
    const ranks = this.getCurrentUserRoleIds()
      .map((id) => this.ROLE_RANK[id])
      .filter((r) => r !== undefined);

    return ranks.length ? Math.min(...ranks) : Number.MAX_SAFE_INTEGER;
  }

  private getCurrentUserRoleIds(): string[] {
    const raw = this.localStorageService.get(LOCALSTORAGE_ENUM.ROLES);
    const roles = Array.isArray(raw) ? raw : JSON.parse(raw ?? '[]');
    const ids = roles.map((r: any) => r.id).filter(Boolean);

    // fallback from cookie (refresh cases)
    if (ids.length) return ids;

    const cookieRaw = this.cookieService.getCookie(COOKIE_ENUM.USER_DATA);
    if (!cookieRaw) return [];

    try {
      const parsed = JSON.parse(decodeURIComponent(cookieRaw));
      const rolesCookie = Array.isArray(parsed?.roles) ? parsed.roles : [];
      return rolesCookie.map((r: any) => (typeof r === 'string' ? r : r?.id)).filter(Boolean);
    } catch {
      return [];
    }
  }

  private getRequestKey(item: ApplicationInboxRequest): string | null {
    return item?.requestNumber != null ? String(item.requestNumber) : null;
  }

  private persistPicked(requestNumber: string): void {
    try {
      const map = this.getPickedMap();
      map[requestNumber] = true;
      localStorage.setItem(this.PICKED_STORAGE_KEY, JSON.stringify(map));
    } catch {}
  }

  private isPickedPersisted(requestNumber: string): boolean {
    try {
      const map = this.getPickedMap();
      return !!map[requestNumber];
    } catch {
      return false;
    }
  }

  private getPickedMap(): Record<string, boolean> {
    try {
      const raw = localStorage.getItem(this.PICKED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  }

  //#endregion

  makeRequestUnVisibled(request: ApplicationInboxRequest) {
    request.visible = false;
    this.service.update(request).subscribe({
      next: (res: any) => {
        this.loadList().subscribe({
          next: (response) => this.handleLoadListSuccess(response),
          error: this.handleLoadListError,
        });
      },
    });
  }

  /* =========================
      PICK / TAKE DECISION ONLY
     ========================= */

  pick(item: ApplicationInboxRequest) {
    const key = this.getRequestKey(item);
    if (!key) return;
    if (this.pickingSet.has(key)) return;

    this.pickingSet.add(key);

    this.service
      .pick(item.requestNumber as any)
      .pipe(finalize(() => this.pickingSet.delete(key)))
      .subscribe({
        next: () => {
          // ✅ immediate switch (same session)
          this.pickedCache.set(key, { userId: '__ME__', roleId: this.getCurrentUserMainRoleId() });

          // ✅ persist (fix refresh / relogin)
          this.persistPicked(key);

          // ✅ reload list (keep your old behavior)
          this.loadList().subscribe({
            next: (r) => this.handleLoadListSuccess(r),
            error: this.handleLoadListError,
          });
        },
        error: (err: unknown) => console.error('Pick failed:', err),
      });
  }

  isPickingRow(item: ApplicationInboxRequest): boolean {
    const key = this.getRequestKey(item);
    return !!key && this.pickingSet.has(key);
  }

  ////
  canremoveunvisible(statusId: number): boolean {
    return statusId === STATUS_ENUM.PENDING_COMPLETION_OF_REQUIREMENTS;
  }

  canPick(item: ApplicationInboxRequest): boolean {
    return this.permissionService.canPick(item, this.cookieService.getUserRole() ?? []);
  }

  canDecide(item: ApplicationInboxRequest): boolean {
    return this.permissionService.canDecide(item, this.cookieService.getUserRole() ?? []);
  }

  override onPageChange(event: PaginatorState, isStoredProcedure?: boolean): void {
    this.setFilters();
    super.onPageChange(event, isStoredProcedure, 'creationDate');
  }

  openRequest(request: any) {
    this.nav.navigate(request);
  }
  gotToHomeRoute() {
    this.router.navigate([this.nav.gotToHomeRoute()]);
  }

  isManagerOrGeneral(): boolean {
    const roleIds = this.cookieService.getUserRole();
    return (
      roleIds?.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT) ||
      roleIds?.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING)
    );
  }

  reloadResolver() {
    this.setFilters();
    super.search();
  }

  //#region overrides

  override openDialog(nationality: ApplicationInboxRequest): void {}

  override initListComponent(): void {
    const resolvedData = this.route.snapshot.data['list'];
    this.currentUser = resolvedData?.user;
    this.list = resolvedData?.bindingList.list;
    this.paginationInfo = resolvedData?.bindingList.paginationInfo;
    const allowedStatusIds = this.statusScopeService.getFinalOrdersStatuses();
    this.statuses = (resolvedData?.statuses ?? []).filter((status: BaseLookupModel) =>
      allowedStatusIds.includes(status.id!)
    );
    this.entityTypes = resolvedData?.entityType;
    this.cities = resolvedData?.cities;
    this.regions = resolvedData?.regions;
    this.locations = resolvedData?.locations;
    let serviceOptions: any;
    serviceOptions = resolvedData?.services;

    // visa attestation is offered to external users only, so it is hidden from this filter
    this.services = serviceOptions.filter(
      (item: any) =>
        item.isActive &&
        item.parentServiceId !== null &&
        item.id !== SERVICE_TYPE_ENUM.VISA_ATTESTATION
    );

    this.responsibleUsers = resolvedData?.empUsers;
    this.managerUsers = resolvedData?.managerUsers;
    this.generalManagerUsers = resolvedData?.generalManagerUsers;

    let processList = resolvedData?.processOptions;
    const isArabic = this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;
    this.processOptions = processList.map((item: any) => ({
      label: isArabic ? item.nameAr : item.name,
      value: item.id,
    }));
    // this.filterModel.visible = true;
  }

  protected override getBreadcrumbKeys(): {
    labelKey: string;
    icon?: string;
    routerLink?: string;
  }[] {
    return [{ labelKey: this.translateService.instant('FINAL_ORDERS.TITLE') }];
  }

  protected override mapModelToExcelRow(
    model: ApplicationInboxRequest,
    index: number
  ): { [key: string]: any } {
    return {
      [this.translateService.instant('MY_MISSIONS.TABLE_REQUEST_NUMBER')]: model.applicationNumber,
      [this.translateService.instant('MY_MISSIONS.TABLE_CREATION_DATE')]: model.creationDate
        ? this.datePipe.transform(model.creationDate, 'dd/MM/yyyy')
        : '',
      [this.translateService.instant('MY_MISSIONS.TABLE_EVENT_NAME_AR')]: model.nameAr,
 //     [this.translateService.instant('MY_MISSIONS.TABLE_EVENT_NAME_EN')]: model.nameEn,
      [this.translateService.instant('MY_MISSIONS.TABLE_ENTITY_AR')]: model.entityAr,
 //     [this.translateService.instant('MY_MISSIONS.TABLE_ENTITY_EN')]: model.entityEn,
      [this.translateService.instant('MY_MISSIONS.TABLE_ENTITY_UNION_NUMBER')]:
        model.entityUnionNumber ?? '',
      [this.translateService.instant('MY_MISSIONS.TABLE_APPLICANT_EMAIL')]:
        model.applicantEmail ?? '',
      [this.translateService.instant('MY_MISSIONS.TABLE_APPLICANT_PHONE')]:
        model.applicantPhone ?? '',
      [this.translateService.instant('MY_MISSIONS.LICENCE_NUMBER')]: model.licenseNumber ?? '',
      [this.translateService.instant('MY_MISSIONS.LOCATION_NAME')]: model.locationName() ?? '',
      [this.translateService.instant('MY_MISSIONS.TABLE_SERVICE_TYPE')]: model.getServiceName(),
//      [this.translateService.instant('MY_MISSIONS.PROCESS_TYPE')]: model.getProcessName(),
      [this.translateService.instant('MY_MISSIONS.TABLE_STATUS')]: model.statusName(),
      [this.translateService.instant('MY_MISSIONS.TABLE_RESPONSIBLE')]: model.employeeName(),
//      [this.translateService.instant('MY_MISSIONS.MANAGER_NAME')]: model.currentManagerName(),
      // [this.translateService.instant('MY_MISSIONS.GENERAL_MANAGER_NAME')]:
      //   model.currentGeneralManagerName(),

      [this.translateService.instant('MY_MISSIONS.TABLE_PROCESSING_TIME')]:
        `${model.timeProcessing} ${this.translateService.instant('MY_MISSIONS.DAYS')}`,
      [this.translateService.instant('MY_MISSIONS.TABLE_LAST_UPDATE')]: model.lastUpdateDate
        ? this.datePipe.transform(model.creationDate, 'dd/MM/yyyy')
        : '',
      [this.translateService.instant('MY_MISSIONS.EVENT_DATE_FROM')]: model.issueDateGregorian
        ? this.datePipe.transform(model.issueDateGregorian, 'dd/MM/yyyy')
        : '',
      [this.translateService.instant('MY_MISSIONS.EVENT_DATE_TO')]: model.dueDateGregorian
        ? this.datePipe.transform(model.dueDateGregorian, 'dd/MM/yyyy')
        : '',
      [this.translateService.instant('MY_MISSIONS.CITY')]: model.cityName(),
      [this.translateService.instant('MY_MISSIONS.REGION')]: model.regionName(),
    };
  }

  override resetSearch(
    isStoredProcedure?: boolean,
    filterModel?: ApplicationInboxRequestFilter | undefined
  ): void {
    this.filterModel = new ApplicationInboxRequestFilter();
    this.setFilters();
    super.resetSearch(isStoredProcedure, this.filterModel);
  }

  override exportExcel(
    fileName?: string,
    isStoredProcedure?: boolean,
    _isSearchClicked?: boolean,
    _isFilterSend?: boolean,
    fixedFilters?: FilterEntry<ApplicationInboxRequestFilter>[]
  ): void {
    const roleIds = this.cookieService.getUserRole();

    super.exportExcel(fileName, isStoredProcedure, _isSearchClicked, _isFilterSend, [
      {
        key: 'applicantUnderProcessingStatusIds',
        value: this.statusScopeService.getStatusesByRoles(roleIds),
      },
      // { key: 'visible', value: true },
    ]);
  }

  setFilters() {
    this.filterModel.applicantUnderProcessingStatusIds = this.statusScopeService.getFinalOrdersStatuses();
    // this.filterModel.visible = true;
    this.filterModel.isFinalOrders = true;
  }

  underProcessingStatuses: number[] = [
    STATUS_ENUM.PENDING_COMPLETION_OF_REQUIREMENTS,
    STATUS_ENUM.PENDING_REQUEST_SELECTION,
    STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION,
    STATUS_ENUM.AWAITING_MANAGER_DECISION,
    STATUS_ENUM.RETURNED_AFTER_COMPLETING_REQUIREMENTS,
    STATUS_ENUM.AWAITING_MODIFICATION,
    STATUS_ENUM.RETURNED_AFTER_MODIFICATION,
    STATUS_ENUM.AWAITING_GENERAL_MANAGER_DECISION,
    STATUS_ENUM.RETURNED_FOR_MODIFICATION,
    STATUS_ENUM.PENDING_INVOICE_PAYMENT,
    STATUS_ENUM.LICENSE_ISSUED,
    STATUS_ENUM.CANCELED_REQUEST,
    STATUS_ENUM.RETURNED_AFTER_MODIFICATION,
    STATUS_ENUM.REQUEST_REJECTED,
    STATUS_ENUM.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE,
    STATUS_ENUM.PENDING_CIVIL_DEFENSE_LICENSE,
    STATUS_ENUM.RETURNED_TO_THE_ORGANIZER_TO_CORRECT_THE_CIVIL_DEFENSE_REQUIREMENTS,
  ];
  isUnderProcessingStatus(statusId: number): boolean {
    return this.underProcessingStatuses.includes(statusId);
  }
  getStatusStyle(statusId: number) {
    // BLUE group → "Under Processing"
    if (this.isUnderProcessingStatus(statusId)) {
      return { badge: 'badge-blue', dot: 'dot-blue' };
    }

    switch (statusId) {
      case this.APPLICATION_STATUS_ENUM.PendingCompletionOfRequirements:
        return { badge: 'badge-orange', dot: 'dot-orange' };

      case this.APPLICATION_STATUS_ENUM.PendingInvoicePayment:
        return { badge: 'badge-orange', dot: 'dot-orange' };

      case this.APPLICATION_STATUS_ENUM.LicenseIssued:
        return { badge: 'badge-green', dot: 'dot-green' };

      case this.APPLICATION_STATUS_ENUM.RequestClosedPaymentInvoiceExpired:
        // return { badge: 'badge-purple', dot: 'dot-purple' };
        return { badge: 'badge-gray', dot: 'dot-gray' };

      case this.APPLICATION_STATUS_ENUM.RequestRejected:
        return { badge: 'badge-red', dot: 'dot-red' };

      case this.APPLICATION_STATUS_ENUM.Draft:
      default:
        return { badge: 'badge-gray', dot: 'dot-gray' };
    }
  }

  override search(isStoredProcedure?: boolean): void {
    this.setFilters();
    super.search(isStoredProcedure);
  }
}
