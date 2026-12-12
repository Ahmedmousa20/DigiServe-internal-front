import { Component, inject, Input } from '@angular/core';
import { MenuItem, MessageService } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import {
  BaseListComponent,
  FilterEntry,
} from '@/abstracts/base-components/base-list/base-list.component';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ApplicationInboxRequestFilter } from '@/models/features/applicationInboxRequest/applicationInboxRequest-filter';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { StatusSplitedbycommaService } from '@/models/shared/Services/splited-by-comma.service';
import { BaseLookupModel } from '@/features/admin/lookups/base-lookup-model';
import { STATUS_ENUM } from '@/enums/status-enum';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { finalize, map, Observable } from 'rxjs';
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { EntityType } from '@/models/features/setting/EntityType/entity-type';
import { ServiceService } from '@/services/features/service.service';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { mode } from 'crypto-js';
import { ProfileService } from '@/services/Login/Profile.service';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { userProfile } from '@/models/features/Login/Profile';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';
import { AuthService } from '@/services/auth/auth.service';
import { LocalStorageService } from '@/services/shared/local-storage.service';

// ✅ add (only to get user info after refresh)
import { CookieService } from '@/services/shared/cookie.service';
import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { PickButtonComponent } from '../../../shared-buttons/pick-button/pick-button.component';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { ConfirmationService } from '@/services/shared/confirmation.service';
import { DIALOG_ENUM } from '@/enums/dialog-enum';

@Component({
  selector: 'app-binding-list',
  imports: [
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
    PickButtonComponent,
  ],
  templateUrl: './pending-list.component.html',
  styleUrl: './pending-list.component.scss',
  providers: [DatePipe],
})
export class PendingListComponent extends BaseListComponent<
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
  confirmationService = inject(ConfirmationService);
  //#endregion

  //#region variables
  @Input() statuses: BaseLookupModel[] = [];
  @Input() services: BaseLookupModel[] = [];
  @Input() responsibleUsers: userProfile[] = [];
  @Input() entityTypes: EntityType[] = [];
  @Input() managerUsers: userProfile[] = [];
  @Input() generalManagerUsers: userProfile[] = [];
  filterModel: ApplicationInboxRequestFilter = new ApplicationInboxRequestFilter();
  currentUser?: LoggedInUser;
  override dialogSize: any;
  APPLICATION_STATUS_ENUM = APPLICATION_STATUS_ENUM;

  isPicking = false;
  @Input() processOptions: BaseLookupModel[] = [];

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
    } catch { }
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

  makeRequestUnVisibled(request: any) {
    const dialogRef = this.confirmationService.open({
      messages: ['COMMON.CONFIRM_DELETE'],
      confirmText: 'COMMON.OK',
      cancelText: 'COMMON.CANCEL',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === DIALOG_ENUM.OK) {
        this.service.setVisibility(request.requestNumber, false).subscribe({
          next: () => {
            request.visible = false;
            this.search();
          },
        });
      }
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
    return (
      statusId === STATUS_ENUM.PENDING_COMPLETION_OF_REQUIREMENTS ||
      statusId === STATUS_ENUM.RETURNED_TO_THE_ORGANIZER_TO_CORRECT_THE_CIVIL_DEFENSE_REQUIREMENTS ||
      statusId === STATUS_ENUM.PENDING_CIVIL_DEFENSE_LICENSE
    );
  }



  hasOnlyReadOnlyRole(): boolean {
    return this.cookieService.hasOnlyReadOnlyRole();
  }
  canPick(item: ApplicationInboxRequest): boolean {
    return this.permissionService.canPick(item, this.cookieService.getUserRole() ?? []);
  }

  canDecide(item: ApplicationInboxRequest): boolean {
    return (
      this.permissionService.canDecide(item, this.cookieService.getUserRole() ?? [])
    );
  }

  isInternalLicenseUser(): boolean {
    return this.permissionService.isInternalLicenseUser(this.cookieService.getUserRole() ?? []);
  }

  // Employee who picked the request (assigned to him) and can decide on it may re-assign it,
  // even though canPick() is false for him at that point.
  canReAssignPick(item: ApplicationInboxRequest): boolean {
    return (
      this.cookieService.isEmployee() &&
      !this.permissionService.isFinalStatus(item.fkStatusId) &&
      this.permissionService.canDecide(item, this.cookieService.getUserRole() ?? [])
    );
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

  override openDialog(nationality: ApplicationInboxRequest): void { }

  override initListComponent(): void {
    this.paginationParams.orderBy = 'CreationDate';
    this.paginationParams.sortDir = 'DESC';
    const resolvedData = this.route.snapshot.data['list'];
    this.currentUser = resolvedData?.user;
    this.paginationInfo = { totalItems: 0 } as any;
    this.filterModel.visible = true;
    this.search();
  }

  protected override getBreadcrumbKeys(): {
    labelKey: string;
    icon?: string;
    routerLink?: string;
  }[] {
    return [
      { labelKey: this.translateService.instant('SIDE_MENU.MAIN') },
      { labelKey: this.translateService.instant('MY_MISSIONS.TITLE') },
    ];
  }

  protected override mapModelToExcelRow(
    model: ApplicationInboxRequest,
    index: number
  ): { [key: string]: any } {
    return {
      [this.translateService.instant('MY_MISSIONS.TABLE_REQUEST_NUMBER')]: model.applicationNumber,
      [this.translateService.instant('MY_MISSIONS.TABLE_CREATION_DATE')]: model.creationDate
        ? this.datePipe.transform(model.creationDate, 'dd/MM/yyyy HH:mm')
        : '',
      [this.translateService.instant('MY_MISSIONS.TABLE_ENTITY')]: model.entityName(),
      [this.translateService.instant('MY_MISSIONS.TABLE_SERVICE_TYPE')]: model.getServiceName(),
      [this.translateService.instant('MY_MISSIONS.PROCESS_TYPE')]: model.getProcessName(),
      [this.translateService.instant('MY_MISSIONS.TABLE_STATUS')]: model.statusName(),
      [this.translateService.instant('MY_MISSIONS.TABLE_RESPONSIBLE')]: model.employeeName(),
      [this.translateService.instant('MY_MISSIONS.MANAGER_NAME')]: model.currentManagerName(),
      [this.translateService.instant('MY_MISSIONS.GENERAL_MANAGER_NAME')]:
        model.currentGeneralManagerName(),

      [this.translateService.instant('MY_MISSIONS.TABLE_PROCESSING_TIME')]:
        `${model.timeProcessing} ${this.translateService.instant('MY_MISSIONS.DAYS')}`,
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
      { key: 'visible', value: true },
    ]);
  }

  setFilters() {
    const roleIds = this.cookieService.getUserRole();
    const allowedStatuses = this.statusScopeService.getStatusesByRoles(roleIds);
    this.filterModel.applicantUnderProcessingStatusIds = allowedStatuses;
    this.filterModel.visible = true;
  }

  underProcessingStatuses: number[] = [
    this.APPLICATION_STATUS_ENUM.UnderProcessing,
    this.APPLICATION_STATUS_ENUM.PendingRequestSelection,
    this.APPLICATION_STATUS_ENUM.AwaitingResponsibleDecision,
    this.APPLICATION_STATUS_ENUM.AwaitingManagerDecision,
    this.APPLICATION_STATUS_ENUM.AwaitingGeneralManagerDecision,
    this.APPLICATION_STATUS_ENUM.ReturnedAfterCompletingRequirements,
    this.APPLICATION_STATUS_ENUM.AwaitingModification,
    this.APPLICATION_STATUS_ENUM.ReturnedAfterModification,
  ];

  getStatusStyle(statusId: number) {
    // BLUE group → "Under Processing"
    if (this.underProcessingStatuses.includes(statusId)) {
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
