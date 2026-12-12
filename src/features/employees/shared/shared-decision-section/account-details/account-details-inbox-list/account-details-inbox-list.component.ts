import { Component, inject, Input } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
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
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { EntityType } from '@/models/features/setting/EntityType/entity-type';
import { ServiceService } from '@/services/features/service.service';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ProfileService } from '@/services/Login/Profile.service';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { userProfile } from '@/models/features/Login/Profile';
import { AuthService } from '@/services/auth/auth.service';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
@Component({
  selector: 'app-account-details-inbox-list',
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
  ],
  templateUrl: './account-details-inbox-list.component.html',
  styleUrl: './account-details-inbox-list.component.scss',
  standalone:true,
  providers: [DatePipe],
})
export class AccountDetailsInboxListComponent extends BaseListComponent<
  ApplicationInboxRequest,
  any,
  ApplicationInboxRequestService,
  ApplicationInboxRequestFilter
> {
  @Input() resolvedData: any;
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
  filterModel: ApplicationInboxRequestFilter = new ApplicationInboxRequestFilter();
  currentUser?: LoggedInUser;
  override dialogSize: any;
  APPLICATION_STATUS_ENUM = APPLICATION_STATUS_ENUM;

  isPicking = false;
  processOptions: { label: string; value: number }[] = [];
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
  //#endregion
  canremoveunvisible(statusId: number): boolean {
    return statusId === STATUS_ENUM.PENDING_COMPLETION_OF_REQUIREMENTS;
  }

  hasOnlyReadOnlyRole(): boolean {
    return this.cookieService.hasOnlyReadOnlyRole();
  }
  canDecide(item: ApplicationInboxRequest): boolean {
    return this.permissionService.canDecide(item, this.cookieService.getUserRole() ?? []);
  }

  isInternalLicenseUser(): boolean {
    return this.permissionService.isInternalLicenseUser(this.cookieService.getUserRole() ?? []);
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
    const resolvedData = this.resolvedData;
    this.currentUser = resolvedData?.user;
    this.list = resolvedData?.bindingList.list;
    this.paginationInfo = resolvedData?.bindingList.paginationInfo;
    this.statuses = resolvedData?.statuses;
    this.entityTypes = resolvedData?.entityType;
    let serviceOptions: any;
    serviceOptions = resolvedData?.services;

    this.services = serviceOptions.filter(
      (item: any) => item.isActive && item.parentServiceId !== null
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
        ? this.datePipe.transform(model.creationDate, 'dd/MM/yyyy')
        : '',
      [this.translateService.instant('MY_MISSIONS.EVENT_START_DATE')]: model.issueDateGregorian
        ? this.datePipe.transform(model.issueDateGregorian, 'dd/MM/yyyy')
        : '',
      [this.translateService.instant('MY_MISSIONS.EVENT_END_DATE')]: model.dueDateGregorian
        ? this.datePipe.transform(model.dueDateGregorian, 'dd/MM/yyyy')
        : '',
      [this.translateService.instant('MY_MISSIONS.TABLE_ENTITY')]: model.entityName(),
      [this.translateService.instant('MY_MISSIONS.TABLE_SERVICE_TYPE')]: model.getServiceName(),
      [this.translateService.instant('MY_MISSIONS.PROCESS_TYPE')]: model.getProcessName(),
      [this.translateService.instant('MY_MISSIONS.TABLE_STATUS')]: model.statusName(),
      [this.translateService.instant('MY_MISSIONS.TABLE_RESPONSIBLE')]: model.assigneeName(),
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
        value: this.statusScopeService.getAllStatuses(),
      },
    ]);
  }

  setFilters() {
    const roleIds = this.cookieService.getUserRole();
    const allowedStatuses = this.statusScopeService.getAllStatuses();
    this.filterModel.applicantUnderProcessingStatusIds = allowedStatuses;
    // No `visible` filter: requests an employee removed from their task list still belong here.
    this.filterModel.fkLinkedAccountId = +(this.activatedRoute.snapshot.paramMap.get('id'))!;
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
