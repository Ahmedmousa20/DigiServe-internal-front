import { ENTITY_TYPE_ENUM } from './../../../../core/enums/entity-type';
import { LinkedAccountListFilter } from '../../../../shared/models/features/orders/linked-account/linked-account-list.filter';
import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PaginatorModule } from 'primeng/paginator';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePicker } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { LookupModalComponent } from '../../lookups/lookup/lookup/lookup-modal/lookup-modal.component';
import { BaseLookupModel } from '../../lookups/base-lookup-model';
import { LanguageService } from '@/services/shared/language.service';
import { TranslateModule, TranslatePipe } from '@ngx-translate/core';
import { BaseListComponent } from '../../../../core/abstracts/base-components/base-list/base-list.component';
import { LinkedAccount } from '../../../../shared/models/features/orders/linked-account/linked-account ';
import { ViewModeEnum } from '../../../../core/enums/view-mode-enum';
import { LANGUAGE_ENUM } from '../../../../core/enums/language-enum';
import { LINKED_ACCOUNT_STATUS_ENUM } from '@/enums/linked-account-enum';
import { EntityType } from '@/models/features/setting/EntityType/entity-type';
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';

import { LinkedAccountUserProfile } from '@/models/features/orders/linked-account/linked-account-user-profile/linked-account-user-profile';
import { LinkedAccountUserProfileModalComponent } from '../linked-account-managment-modal/linked-account-management-modal/linked-account-management-modal.component';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { STATUS_ENUM } from '@/enums/status-enum';
import { CookieService } from '@/services/shared/cookie.service';
import { LINKED_ACCOUNT_REQUEST_STATUS } from '@/enums/linked-account-status';
import { AccountRouterService } from '@/services/accounts/account-router.service';
import { CustomValidators } from '@/validators/custom-validators';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-linked-accounts-managemen',
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    CommonModule,
    PaginatorModule,
    FormsModule,
    Select,
    DatePicker,
    TranslateModule,
  ],
  templateUrl: './linked-accounts-managemen.component.html',
  styleUrl: './linked-accounts-managemen.component.scss',
})
export class LinkedAccountsManagemenComponent extends BaseListComponent<
  LinkedAccount,
  LinkedAccountsManagemenComponent,
  LinkedAccountService,
  LinkedAccountListFilter
> {
  override openDialog(nationality: LinkedAccount): void { }
  //#region service & injections
  override get service(): LinkedAccountService {
    return this.linkedaccountservice;
  }
  langServic = inject(LanguageService);
  linkedaccountservice = inject(LinkedAccountService);
  entityTypeService = inject(EntityTypeService);
  dialog = inject(MatDialog);
  router = inject(Router);
  cookieService = inject(CookieService);
  accountRouterService = inject(AccountRouterService);

  //#endregion

  //#region variables
  attendance!: any[];
  filterModel: LinkedAccountListFilter = new LinkedAccountListFilter();
  /** Filters of the last search - paging and the Excel export reuse them, not what is typed but not searched yet. */
  private appliedFilter: Partial<LinkedAccountListFilter> = {};
  LinkedAccount = LinkedAccount;
  optionsMap: { [key: string]: any[] } = {};
  LINKED_ACCOUNT_STATUS_ENUM = LINKED_ACCOUNT_STATUS_ENUM;
  entityTypes: EntityType[] = [];
  value!: number;
  selectedEntityType?: number;
  actions: MenuItem[] | undefined;
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  nav = inject(DynamicNavigationService);

  //#endregion

  //#region lifecycle & overrides

  RuterToPage(id: number) {
    this.router.navigate(['/account-registration-details', id]);
  }

  override initListComponent(): void {
    this.loadEntityTypes();
    this.subscribeToRouteParams();
  }

  private loadEntityTypes(): void {
    this.entityTypeService.load().subscribe({
      next: (res) => {
        this.entityTypes = res;
      },
      error: (err) => console.error('Error loading entity types:', err),
    });
  }

  private subscribeToRouteParams(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const statusId = params.get('statusId');
      if (statusId) {
        this.filterModel.statusId = +statusId;
      }
    });
  }

  /**
   * Filters sent to the endpoint - this page only lists the requests waiting for linking.
   * Holders of the read-only role (alone or with another role) get the same unfiltered call as
   * the admin list, so linked accounts show too.
   */
  private get requestFilter(): Partial<LinkedAccountListFilter> {
    if (this.cookieService.hasReadOnlyRole()) {
      return { ...this.appliedFilter };
    }
    return { ...this.appliedFilter, statusId: STATUS_ENUM.WAITING_FOR_LINKED };
  }

  // The list is loaded from the EF endpoint (linked-accounts/admin-paging)
  override loadList() {
    return this.linkedaccountservice.loadLinkedAccountsPaginated(this.paginationParams, this.requestFilter);
  }

  override resetSearch(): void {
    this.filterModel = new LinkedAccountListFilter();
    this.appliedFilter = {};
    super.resetSearch(false, this.filterModel);
  }

  getSearch(): void {
    this.appliedFilter = { ...this.filterModel };
    super.search();
  }

  override exportExcel(fileName: string = 'LinkedAccount.xlsx'): void {
    const allDataParams = {
      ...this.paginationParams,
      pageNumber: 1,
      pageSize: CustomValidators.defaultLengths.INT_MAX,
    };

    this.linkedaccountservice.loadLinkedAccountsPaginated(allDataParams, this.requestFilter).subscribe({
      next: (response) => {
        const fullList = response.list || [];
        if (fullList.length === 0) return;

        const isRTL = this.langServic.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;
        const transformedData = fullList.map((item) => this.mapModelToExcelRow(item));
        const ws = XLSX.utils.json_to_sheet(transformedData);
        const wb: XLSX.WorkBook = XLSX.utils.book_new();
        wb.Workbook = { Views: [{ RTL: isRTL }] };
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
        XLSX.writeFile(wb, fileName);
      },
      error: (_) => {
        this.alertsService.showErrorMessage({ messages: ['COMMON.ERROR'] });
      },
    });
  }

  protected override getBreadcrumbKeys() {
    return [
      {
        labelKey: this.hasOnlyReadOnlyRole()
          ? 'LINKED_ACCOUNT.REQUESTS_TITLE'
          : 'LINKED_ACCOUNT.LIST',
      },
    ];
  }

  get pageTitleKey(): string {
    return this.hasOnlyReadOnlyRole()
      ? 'LINKED_ACCOUNT.REQUESTS_TITLE'
      : 'LINKED_ACCOUNT.PAGE_TITLE';
  }

  openManagerProfileDialog(model: LinkedAccountUserProfile): void {
    this.matDialog.open(LinkedAccountUserProfileModalComponent as any, {
      data: { model },
      width: '100%',
      maxWidth: '1024px',
    });
  }
  protected override mapModelToExcelRow(model: LinkedAccount): { [key: string]: any } {
    return {
      [this.translateService.instant('LINKED_ACCOUNT.ENTITY_TYPE')]: this.getEntityType(model),
      [this.translateService.instant('LINKED_ACCOUNT.ENTITY_NAME')]: this.getCompanyName(model),
      [this.translateService.instant('ENTITY_PROFILE.COMPANY.ACCOUNT_TYPE')]:
        this.getEntityType(model),
      [this.translateService.instant('LINKED_ACCOUNT.MANAGER_NAME')]: this.getManagerName(model),
      [this.translateService.instant('LINKED_ACCOUNT.MANAGER_PHONE')]:
        this.getManagerPhoneNumber(model),
      [this.translateService.instant('LINKED_ACCOUNT.MANAGER_EMAIL')]: this.getManagerEmail(model),
      [this.translateService.instant('LINKED_ACCOUNT.COMMERCIAL_RECORD')]:
        model.companyCommercialRecord ?? '',
      [this.translateService.instant('LINKED_ACCOUNT.ID_OR_PASSPORT')]: model.companySSN ?? '',
      [this.translateService.instant('LINKED_ACCOUNT.CREATION_DATE')]: model.creationDate
        ? new Date(model.creationDate).toLocaleDateString('en-US')
        : '',
      [this.translateService.instant('LINKED_ACCOUNT.STATUS')]: this.getStatusName(model),
    };
  }
  //#endregion

  //#region language helpers
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }
  isCurrentLanguageEnglish() {
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
  }
  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
  }

  get localizedEntityTypeOptions() {
    return this.entityTypes.map((et) => ({
      label: this.getLocalizedValue(et, 'name', 'nameAr'),
      value: et.id,
    }));
  }

  getEntityTypeName(account: LinkedAccount) {
    switch (account.entityTypeId) {
      case ENTITY_TYPE_ENUM.COMPANY:
        return this.getLocalizedValue(account, 'companyNameEn', 'companyNameAr');
      case ENTITY_TYPE_ENUM.GOVERNMENT_ORGANIZATION:
        return this.getLocalizedValue(
          account,
          'governmentOrganizationName',
          'governmentOrganizationName'
        );
      case ENTITY_TYPE_ENUM.SPEAKER:
        return this.getLocalizedValue(account, 'speakerNameEn', 'speakerNameAr');
      case ENTITY_TYPE_ENUM.HOSTING_VENUE:
        return this.getLocalizedValue(account, 'hostingVenueNameEn', 'hostingVenueNameAr');
      case ENTITY_TYPE_ENUM.PROFFESIONAL_SCIENTIFIC_HEALTH_ASSOCIATION:
        return this.getLocalizedValue(
          account,
          'professionalScientificHealthAssociationName',
          'professionalScientificHealthAssociationName'
        );
      case ENTITY_TYPE_ENUM.CHARITABLE_ORGANIZATION:
        return this.getLocalizedValue(account, 'charitableOrganizationName', 'charitableOrganizationName');
      case ENTITY_TYPE_ENUM.TRAINING_CENTER:
        return this.getLocalizedValue(account, 'trainingCenterName', 'trainingCenterName');
      default:
        return '';
    }
  }

  getCompanyName(account: LinkedAccount) {
    // Use company object if available
    return  this.getLocalizedValue(account, 'companyNameEn', 'companyNameAr');
  }


  getManagerName(account: LinkedAccount) {
    return this.getLocalizedValue(account, 'managerNameEn', 'managerNameAr');
  }

  getEntityType(account: LinkedAccount) {
    return this.getLocalizedValue(account, 'entityTypeNameEn', 'entityTypeNameAr');
  }

  getStatusName(account: LinkedAccount) {
    return this.getLocalizedValue(account, 'statusNameEn', 'statusNameAr');
  }

  getManagerPhoneNumber(account: LinkedAccount) {
    return this.getLocalizedValue(account, 'managerPhone', 'managerPhone');
  }
  getManagerEmail(account: LinkedAccount) {
    return this.getLocalizedValue(account, 'managerEmail', 'managerEmail');
  }

  //#endregion

  //#region account actions
  changeStatus(accountId: number, status: LINKED_ACCOUNT_REQUEST_STATUS) {
    this.linkedaccountservice.updateStatus(accountId, status).subscribe({
      next: () => {
        this.alertsService.showSuccessMessage({
          messages: [this.translateService.instant('LINKED_ACCOUNT.STATUS_UPDATED')],
        });
        this.search();
      },
      error: () => {
        this.alertsService.showErrorMessage({
          messages: [this.translateService.instant('LINKED_ACCOUNT.STATUS_UPDATE_FAILED')],
        });
      },
    });
  }

  //#endregion

  //#region filtered getters
  get filteredList() {
    return this.list.filter((x) => x.statusId === LINKED_ACCOUNT_STATUS_ENUM.WAITING_FOR_LINKED);
  }

  get activationOptions() {
    return [
      {
        label: this.translateService.instant('LINKED_ACCOUNT.ALL'),
        value: null,
      },
      {
        label: this.translateService.instant('LINKED_ACCOUNT.ACTIVE'),
        value: true,
      },
      {
        label: this.translateService.instant('LINKED_ACCOUNT.INACTIVE'),
        value: false,
      },
    ];
  }

  //#endregion

  openManagerProfile(model: LinkedAccount): void {
    if (!model.managerId) {
      return;
    }

    this.linkedaccountservice.getLinkedAccountUserProfile(model.managerId).subscribe({
      next: (res) => {
        if (res?.data) {
          //  Open a dedicated UserProfile modal using your existing openDialog
          this.openManagerProfileDialog(res.data);
        } else {
          this.alertsService.showErrorMessage({
            messages: ['Manager profile not found.'],
          });
        }
      },
      error: (err) => {
        this.alertsService.showErrorMessage({
          messages: ['Failed to load manager details.'],
        });
      },
    });
  }

  gotToHomeRoute() {
    this.router.navigate([this.nav.gotToHomeRoute()]);
  }

  hasOnlyReadOnlyRole(): boolean {
    return this.cookieService.hasOnlyReadOnlyRole();
  }

  // Account linking decisions belong to licensing employees: anyone without the employee role
  // (read-only only, or a manager / general manager with read-only) just views. An employee with
  // the read-only role decides on the accounts waiting for linking and views the rest, which the
  // read-only role lists for them too.
  canTakeDecision(model: LinkedAccount): boolean {
    if (!this.cookieService.isEmployee()) return false;
    if (!this.cookieService.hasReadOnlyRole()) return true;
    return model.statusId === LINKED_ACCOUNT_STATUS_ENUM.WAITING_FOR_LINKED;
  }

  goToPreview(entityTypeId: number, linkedAccountId: number) {
    this.accountRouterService.go(entityTypeId, linkedAccountId);
  }
}
