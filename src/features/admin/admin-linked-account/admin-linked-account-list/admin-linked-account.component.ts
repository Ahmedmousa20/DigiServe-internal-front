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
import { FormsModule } from '@angular/forms';
import { LanguageService } from '@/services/shared/language.service';
import { TranslateModule, TranslatePipe } from '@ngx-translate/core';
import { BaseListComponent } from '../../../../core/abstracts/base-components/base-list/base-list.component';
import { LinkedAccount } from '../../../../shared/models/features/orders/linked-account/linked-account ';
import { LANGUAGE_ENUM } from '../../../../core/enums/language-enum';
import { EntityType } from '@/models/features/setting/EntityType/entity-type';
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { LinkedAccountUserProfile } from '@/models/features/orders/linked-account/linked-account-user-profile/linked-account-user-profile';
import { LinkedAccountUserProfileModalComponent } from '../../linked-accounts/linked-account-managment-modal/linked-account-management-modal/linked-account-management-modal.component';
import { Select } from 'primeng/select';
import { StatusSplitedbycommaService } from '@/models/shared/Services/splited-by-comma.service';
import { LINKED_ACCOUNT_STATUS_ENUM } from '@/enums/linked-account-enum';
import { LinkedAccountStatusOption } from '@/models/status/linked-account-status-option';
import { ENTITY_TYPE_ENUM } from '@/enums/entity-type';
import { CustomValidators } from '@/validators/custom-validators';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-admin-linked-account',
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    CommonModule,
    PaginatorModule,
    FormsModule,
    Select,
    TranslateModule,
  ],
  templateUrl: './admin-linked-account.component.html',
  styleUrl: './admin-linked-account.component.scss',
})
export class AdminLinkedAccountComponent extends BaseListComponent<
  LinkedAccount,
  AdminLinkedAccountComponent,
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
  Splitedbycomma = inject(StatusSplitedbycommaService);
  entityTypeService = inject(EntityTypeService);
  dialog = inject(MatDialog);
  router = inject(Router);

  //#endregion

  //#region variables
  filterModel: LinkedAccountListFilter = new LinkedAccountListFilter();
  /** Filters of the last search - paging and the Excel export reuse them, not what is typed but not searched yet. */
  private appliedFilter: Partial<LinkedAccountListFilter> = {};
  LinkedAccount = LinkedAccount;
  LINKED_ACCOUNT_STATUS_ENUM = LINKED_ACCOUNT_STATUS_ENUM;
  LANGUAGE_ENUM = LANGUAGE_ENUM;
  entityTypes: EntityType[] = [];
  activationOptions: LinkedAccountStatusOption[] = [];
  actions: MenuItem[] | undefined;
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };

  //#endregion

  //#region lifecycle & overrides

  RuterToPage(id: number) {
    this.router.navigate(['/admin-linked-account-details', id]);
  }

  override initListComponent(): void {
    this.breadcrumbs = [
      { label: 'ADMIN_LINKED_ACCOUNT.PAGE_TITLE' },
    ];

    this.loadEntityTypes();
    this.subscribeToRouteParams();
    this.loadStatusOptions();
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
        this.appliedFilter.statusId = +statusId;
      }
    });
  }

  // The list is loaded from the EF endpoint (linked-accounts/admin-paging)
  override loadList() {
    return this.linkedaccountservice.loadLinkedAccountsPaginated(this.paginationParams, {
      ...this.appliedFilter,
    });
  }

  override search(): void {
    this.appliedFilter = { ...this.filterModel };
    super.search();
  }

  override resetSearch(): void {
    this.filterModel = new LinkedAccountListFilter();
    this.appliedFilter = {};
    super.resetSearch(false, this.filterModel);
  }

  override exportExcel(fileName: string = 'LinkedAccount.xlsx'): void {
    const allDataParams = {
      ...this.paginationParams,
      pageNumber: 1,
      pageSize: CustomValidators.defaultLengths.INT_MAX,
    };

    this.linkedaccountservice
      .loadLinkedAccountsPaginated(allDataParams, { ...this.appliedFilter })
      .subscribe({
        next: (response) => {
          const fullList = response.list || [];
          if (fullList.length === 0) return;

          const isRTL = this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;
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
    return [{ labelKey: 'ADMIN_LINKED_ACCOUNT.PAGE_TITLE' }];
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
      [this.translateService.instant('LINKED_ACCOUNT.REQUEST_NUMBER')]: model.requestNumber ?? '',
      [this.translateService.instant('ADMIN_LINKED_ACCOUNT.ENTITY_TYPE')]:
        this.getEntityType(model),
      [this.translateService.instant('ADMIN_LINKED_ACCOUNT.ENTITY_NAME')]:
        this.getCompanyName(model),
      [this.translateService.instant('ADMIN_LINKED_ACCOUNT.MANAGER_NAME')]:
        this.getManagerName(model),
      [this.translateService.instant('ADMIN_LINKED_ACCOUNT.MANAGER_PHONE')]:
        this.getManagerPhoneNumber(model),
      [this.translateService.instant('ADMIN_LINKED_ACCOUNT.MANAGER_EMAIL')]:
        this.getManagerEmail(model),
      [this.translateService.instant('ADMIN_LINKED_ACCOUNT.COMMERCIAL_RECORD')]:
        model.companyCommercialRecord ?? '',
      [this.translateService.instant('ADMIN_LINKED_ACCOUNT.ID_OR_PASSPORT')]:
        model.companySSN ?? '',
      [this.translateService.instant('ADMIN_LINKED_ACCOUNT.STATUS')]: this.getStatusName(model),
    };
  }
  //#endregion

  //#region language helpers
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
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
  loadStatusOptions() {
    const statusIds = [
      LINKED_ACCOUNT_STATUS_ENUM.WAITING_FOR_LINKED,
      LINKED_ACCOUNT_STATUS_ENUM.WAITING_FOR_INVOICE_PAYMENT,
      LINKED_ACCOUNT_STATUS_ENUM.LINKED_ACCOUNT,
      LINKED_ACCOUNT_STATUS_ENUM.CANCELED_ACCOUNT,
    ];

    this.Splitedbycomma.getStatusOptions(statusIds).subscribe({
      next: (options) => {
        this.activationOptions = options;
      },
      error: (err) => console.error('Failed to load status options', err),
    });
  }


  override goToHome(): void {
    this.router.navigate(['/admin-home']);
  }

  getCompanyName(account: LinkedAccount) {
    // Each entity type keeps its name in its own field
    switch (account.entityTypeId) {
      case ENTITY_TYPE_ENUM.COMPANY:
        return this.getLocalizedValue(account, 'companyNameEn', 'companyNameAr');
      case ENTITY_TYPE_ENUM.GOVERNMENT_ORGANIZATION:
        return this.getLocalizedValue(account, 'governmentOrganizationName', 'governmentOrganizationName');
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
  routeToCompany(linkedAccountId: number): void {
    this.router.navigate(['/linked-account', linkedAccountId]);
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

  getStatusBadgeClass(statusId: number): string {
    return statusId === LINKED_ACCOUNT_STATUS_ENUM.LINKED_ACCOUNT
      ? 'bg-[var(--bg-mint-light)] text-[var(--color-forest)]'
      : statusId === LINKED_ACCOUNT_STATUS_ENUM.CANCELED_ACCOUNT
        ? 'bg-[var(--bg-rose-light)] text-[var(--color-crimson-dark)]'
        : statusId === LINKED_ACCOUNT_STATUS_ENUM.WAITING_FOR_INVOICE_PAYMENT
          ? 'bg-[var(--bg-soft-gray)] text-[var(--color-charcoal)]'
          : 'bg-[var(--bg-cream-light)] text-[var(--color-rust)]';
  }

  getStatusDotClass(statusId: number): string {
    return statusId === LINKED_ACCOUNT_STATUS_ENUM.LINKED_ACCOUNT
      ? 'bg-[var(--bg-pine-dark)]'
      : statusId === LINKED_ACCOUNT_STATUS_ENUM.CANCELED_ACCOUNT
        ? 'bg-[var(--bg-crimson-deep)]'
        : statusId === LINKED_ACCOUNT_STATUS_ENUM.WAITING_FOR_INVOICE_PAYMENT
          ? 'bg-[var(--bg-slate-dark)]'
          : 'bg-[var(--bg-rust-dark)]';
  }

  getManagerPhoneNumber(account: LinkedAccount) {
    return this.getLocalizedValue(account, 'managerPhone', 'managerPhone');
  }
  getManagerEmail(account: LinkedAccount) {
    return this.getLocalizedValue(account, 'managerEmail', 'managerEmail');
  }
  get langOptionLabel(): string {
    const lang = this.langServic.getCurrentLanguage();
    return lang === LANGUAGE_ENUM.ARABIC ? 'nameAr' : 'nameEn';
  }

  //#endregion

  //#region filtered getters
  get filteredList() {
    return this.list || [];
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
}
