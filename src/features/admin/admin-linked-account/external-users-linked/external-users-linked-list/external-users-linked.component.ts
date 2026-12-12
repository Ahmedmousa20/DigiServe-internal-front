import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { LanguageService } from '@/services/shared/language.service';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { LinkedAccountExternalUsers } from '@/models/features/orders/linked-account-external-users/linked-account-external-users';
import { LinkedAccountExternalUsersService } from '@/services/Orders/linked-account-external-users/linked-account-external-users.service';
import { LinkedAccountFilter } from '@/models/features/orders/linked-account/linked-account.filter';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LinkedAccountExternalUsersFilterParams } from '@/models/features/orders/linked-account-external-users/linked-account-external-users.filter';
import { ButtonModule } from 'primeng/button';
import { userProfile } from '@/models/features/Login/Profile';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { LinkedAccountUserProfile } from '@/models/features/orders/linked-account/linked-account-user-profile/linked-account-user-profile';
import { LinkedAccountUserProfileModalComponent } from '@/features/admin/linked-accounts/linked-account-managment-modal/linked-account-management-modal/linked-account-management-modal.component';
import { ExternalUsersLinkrdDeailsModalComponent } from '../external-users-linked-deails-modal/external-users-linked-deails-modal.component';

@Component({
  selector: 'app-external-users-linkrd',
  standalone: true,
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    PaginatorModule,
    FormsModule,
    Select,
    TranslateModule,
    ButtonModule,
  ],
  templateUrl: './external-users-linked.component.html',
  styleUrl: './external-users-linked.component.scss',
})
export class ExternalUsersLinkrdComponent extends BaseListComponent<
  LinkedAccountExternalUsers,
  ExternalUsersLinkrdComponent,
  LinkedAccountExternalUsersService,
  LinkedAccountExternalUsersFilterParams
> {
  //#region service & injections
  linkedaccountservice = inject(LinkedAccountExternalUsersService);
  langServic = inject(LanguageService);
  dialog = inject(MatDialog);
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  linkedaccountservicee = inject(LinkedAccountService);

  private readonly route = inject(ActivatedRoute);

 get serviceSuspensionOptions(): { label: string; value: boolean }[] {
  return [
    {
      label: this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.SUSPEND_SERVICES'),
      value: false,
    },
    {
      label: this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.UNSUSPEND_SERVICES'),
      value: true,
    },
  ];
}

  getTranslatedLabel(option: { labelKey: string; value: boolean }): string {
    return this.translateService.instant(option.labelKey);
  }

  // Bind selected value
  selectedSuspensionStatus: boolean | undefined = undefined;
  //#endregion

  //#region variables
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };

  filterModel: LinkedAccountExternalUsersFilterParams =
    new LinkedAccountExternalUsersFilterParams();
  actions: MenuItem[] | undefined;
  value!: number;
  //#endregion

  //#region lifecycle & overrides
  RuterToPage(id: number) {
    this.router.navigate(['/external-users-linked-details', id]);
  }

  get service(): LinkedAccountExternalUsersService {
    return this.linkedaccountservice;
  }

  override initListComponent(): void {
    this.subscribeToResolverData();
  }

  private subscribeToResolverData(): void {
    this.route.data.subscribe(({ paginatedData }) => {
      if (paginatedData) {
        this.list = paginatedData.list || [];
        this.paginationInfo = paginatedData.paginationInfo;
      } else {
        this.list = [];
      }
    });
  }

  override loadList() {
    return this.service.loadLinkedAccountExternalUsersPaginated(
      this.paginationParams,
      this.filterModel
    );
  }

  override search() {
    this.isSeachClick = true;
    this.paginationParams.pageNumber = 1;
    this.first = 0;

    // Map selected dropdown to your filter model
    this.filterModel.isServiceSuspended = this.selectedSuspensionStatus;

    this.loadList().subscribe({
      next: (response) => this.handleLoadListSuccess(response),
      error: this.handleLoadListError,
    });
  }

  override resetSearch(isStoredProcedure: boolean = false, filterModel?: LinkedAccountExternalUsersFilterParams) {
  // Reset dropdown
  this.selectedSuspensionStatus = undefined;

  // Call generic reset from BaseListComponent
  super.resetSearch(isStoredProcedure, filterModel);
}

  toggleServiceSuspension(model: LinkedAccountExternalUsers): void {
    const previousState = model.isServiceSuspended;

    // Optimistic UI update
    model.isServiceSuspended = !previousState;
    this.cdr.detectChanges();

    this.linkedaccountservice.toggleServiceSuspension(model.id).subscribe({
      next: () => this.cdr.detectChanges(),
      error: () => {
        model.isServiceSuspended = previousState;
        this.cdr.detectChanges();
      },
    });
  }

  override onPageChange(event: PaginatorState, isStoredProcedure?: boolean): void {
    super.onPageChange(event, isStoredProcedure);
  }

  override getBreadcrumbKeys() {
    return [{ labelKey: 'EXTERNAL_USERS.LIST' }];
  }

  openDialog(model?: LinkedAccountExternalUsers): void {
    const dialogRef = this.dialog.open(ExternalUsersLinkrdDeailsModalComponent, {
      width: this.dialogSize.width,
      maxWidth: this.dialogSize.maxWidth,
      data: { model },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.search();
      }
    });
  }

  mapModelToExcelRow(model: LinkedAccountExternalUsers): { [key: string]: any } {
    const getValue = (enKey: keyof typeof model, arKey: keyof typeof model) =>
      this.getLocalizedValue(model, enKey, arKey) || '';

    return {
      [this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.ENTITY_TYPE')]: getValue(
        'entityTypeNameEn',
        'entityTypeNameAr'
      ),

      [this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.COMPANY_NAME')]: getValue(
        'companyNameEn',
        'companyNameAr'
      ),

      [this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.MANAGER_NAME')]: getValue(
        'managerNameEn',
        'managerNameAr'
      ),

      [this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.MANAGER_EMAIL')]:
        model.managerEmail ?? '',

      [this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.MANAGER_PHONE')]:
        model.managerPhone ?? '',

      [this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.COMMERCIAL_RECORD')]:
        model.companyCommercialRecord ?? '',

      [this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.COMPANY_SSN')]:
        model.companySSN ?? '',

      [this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.IS_SERVICE_SUSPENDED')]:
        model.isServiceSuspended
          ? this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.YES')
          : this.translateService.instant('LINKED_ACCOUNT_EXTERNAL_USERS.NO'),
    };
  }

  //#endregion

  //#region helpers
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }

  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '')
      : ((model[arKey] as string) ?? '');
  }

  openManagerProfileDialog(model: LinkedAccountUserProfile): void {
    this.matDialog.open(LinkedAccountUserProfileModalComponent as any, {
      data: { model },
      width: '100%',
      maxWidth: '1024px',
    });
  }

  openManagerProfile(model: LinkedAccountExternalUsers): void {
    if (!model.managerId) return;

    this.linkedaccountservicee.getLinkedAccountUserProfile(model.managerId).subscribe({
      next: (res) => {
        if (res?.data) this.openManagerProfileDialog(res.data);
      },
      error: () => {},
    });
  }



  //#endregion
}
