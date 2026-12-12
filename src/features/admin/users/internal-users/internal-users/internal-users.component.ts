import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { SplitButton } from 'primeng/splitbutton';
import { InternalUsersModalComponent } from '../internal-users-modal/internal-users-modal/internal-users-modal.component';
import { EditUserModalComponent } from '../internal-users-modal/edit-user-modal/edit-user-modal.component';
import { EditUserRoleModalComponent } from '../internal-users-modal/edit-user-role-modal/edit-user-role-modal.component';
import { ChangeUserPasswordComponent } from '../internal-users-modal/change-user-password/change-user-password.component';
import { UserDetailsModalComponent } from '../internal-users-modal/user-details-modal/user-details-modal.component';

import { ProfileService } from '@/services/Login/Profile.service';
import { ProfileFilter } from '@/models/features/Login/Profile-filter';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { LanguageService } from '@/services/shared/language.service';
import { DialogRef } from '@angular/cdk/dialog';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { LookupService } from '@/services/lookups/Lookup/lookup.service';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { RoleService } from '@/services/auth/Role.sevice';
import { Role } from '@/models/auth/Role/Role';
import { UserActivationModalComponent } from '../internal-users-modal/user-activation-modal/user-activation-modal.component';
import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { InternalUserService } from '@/services/auth/internal-user.service';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { PaginationParams } from '@/models/shared/pagination-params';
import { CustomValidators } from '@/validators/custom-validators';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-internal-users',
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
    SplitButton,
    TranslatePipe,
  ],
  templateUrl: './internal-users.component.html',
  styleUrl: './internal-users.component.scss',
})
export class InternalUsersComponent extends BaseListComponent<
  InternalUserProfile,
  InternalUsersModalComponent,
  InternalUserService,
  ProfileFilter
> {
  //#region variables
  languageService = inject(LanguageService);
  filterModel: ProfileFilter = new ProfileFilter();
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  date2: Date | undefined;
  attendance!: any[];
  value!: number;
  actions: MenuItem[] | undefined;
  internalUserService = inject(InternalUserService);
  jobs: Lookup[] = [];
  departments: Lookup[] = [];
  roles: Role[] = [];
  selectedUser?: InternalUserProfile;

  //#endregion

  //#region injects
  dialog = inject(MatDialog);
  lookupService = inject(LookupService);
  roleService = inject(RoleService);
  profileService = inject(ProfileService);
  //#endregion

  //#region overrides
  override get service(): InternalUserService {
    return this.internalUserService;
  }
  override loadList() {
    return this.profileService.loadInternalUsersPaginated(this.paginationParams, {
      ...this.filterModel!,
    });
  }
  override initListComponent(): void {
    this.jobsLookup();
    this.DepartmentsLookup();
    this.getRoles();
    this.fillActions();
  }
  protected override getBreadcrumbKeys(): {
    labelKey: string;
    icon?: string;
    routerLink?: string;
  }[] {
    return [{ labelKey: 'USER_MANAGEMENT.USERS' }];
  }
  protected override mapModelToExcelRow(
    model: InternalUserProfile,
    index: number
  ): { [key: string]: any } {
    return {
      [this.translateService.instant('USER_MANAGEMENT.NAME')]: model.getName(),
      [this.translateService.instant('USER_MANAGEMENT.NATIONAL_ID')]: model.nationalId,
      [this.translateService.instant('USER_MANAGEMENT.EMAIL')]: model.email,
      [this.translateService.instant('USER_MANAGEMENT.PHONE_NUMBER')]: model.phoneNumber,
      [this.translateService.instant('USER_MANAGEMENT.DEPARTMENT')]: model.getDepartmentName(),
      [this.translateService.instant('USER_MANAGEMENT.JOB')]: model.getJobTitleName(),
      [this.translateService.instant('COMMON.ACTIVATION_STATUS')]: model.isActive
        ? this.translateService.instant('COMMON.ACTIVE')
        : this.translateService.instant('COMMON.INACTIVE'),
    };
  }

  override ngOnInit() {
    super.ngOnInit();
  }

  override listenToLanguageChanges(): void {
    this.fillActions();
  }

  //#endregion

  openDialog(model: InternalUserProfile, popupModal?: any): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    if (model.rolesToUser && typeof model.rolesToUser === 'string')
      model.rolesToUser = JSON.parse(model.rolesToUser);
    this.resolveLookupIds(model);
    const lookups = { jobs: this.jobs, departments: this.departments, roles: this.roles };
    this.openBaseDialog(popupModal as any, model, viewMode, false, lookups);
  }

  /**
   * UserProfile/internal-users returns the department/job labels but not their ids,
   * which the edit form binds to - recover them from the loaded lookups.
   */
  private resolveLookupIds(model: InternalUserProfile): void {
    model.fkDepartmentId ??= this.findLookupId(
      this.departments,
      model.departmentAr,
      model.departmentEn
    ) as number;
    model.fkJobId ??= this.findLookupId(this.jobs, model.jobAr, model.jobEn) as number;
  }

  private findLookupId(lookups: Lookup[], nameAr?: string, nameEn?: string): number | undefined {
    if (!nameAr && !nameEn) return undefined;
    return lookups.find((item) => (nameAr ? item.lookupAr === nameAr : item.lookupEn === nameEn))
      ?.id;
  }

  selectRowFromSplit(row: InternalUserProfile, ev?: Event) {
    this.selectedUser = row;
  }

  addUserModalDialog(): void {
    this.openDialog(new InternalUserProfile(), InternalUsersModalComponent);
  }

  editUserModalDialog(): void {
    this.openDialog(this.selectedUser ?? new InternalUserProfile(), EditUserModalComponent);
  }
  editUserRoleModalDialog(): void {
    this.openDialog(this.selectedUser ?? new InternalUserProfile(), EditUserRoleModalComponent);
  }
  ChangeUserPasswordModalDialog(): void {
    this.openDialog(this.selectedUser ?? new InternalUserProfile(), ChangeUserPasswordComponent);
  }
  userActivationModalDialog(): void {
    this.dialogSize = { width: '100%', maxWidth: '600px' };
    this.openDialog(this.selectedUser ?? new InternalUserProfile(), UserActivationModalComponent);
    this.dialogSize = { width: '100%', maxWidth: '1024px' };
  }

  UserDetailsModalDialog(user?: InternalUserProfile): void {
    this.openDialog(user ?? new InternalUserProfile(), UserDetailsModalComponent);
  }

  //#region helpers
  isEnglish() {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  getlookupPropName() {
    return this.isEnglish() ? 'lookupEn' : 'lookupAr';
  }

  fillActions() {
    this.actions = [
      {
        label: this.languageService?.translateService.instant('COMMON.EDIT'),
        command: () => {
          this.editUserModalDialog();
        },
      },
      {
        label: this.languageService?.translateService.instant('USER_MANAGEMENT.ROLE'),
        command: () => {
          this.editUserRoleModalDialog();
        },
      },
      // {
      //   label: 'تغيير كلمة المرور ',
      //   command: () =>ACTIVATE
      //     this.ChangeUserPasswordModalDialog();
      //   },
      // },
      {
        label: this.languageService?.translateService.instant('USER_MANAGEMENT.ACTIVATE'),
        command: () => {
          this.userActivationModalDialog();
        },
      },
    ];
  }
  //#endregion

  //#region lookups
  jobsLookup() {
    this.lookupService.GetLookupByLookupTypeId(LOOKUP_TYPE_ENUM.JOB).subscribe((res) => {
      this.jobs = res;
    });
  }

  DepartmentsLookup() {
    this.lookupService.GetLookupByLookupTypeId(LOOKUP_TYPE_ENUM.DEPARTMENT).subscribe((res) => {
      this.departments = res;
    });
  }

  getRoles() {
    this.roleService.getRolesByIds(this.rolesToGet).subscribe((res) => {
      this.roles = res;
    });
  }

  get rolesToGet() {
    return [
      ROLES_ENUM.EMPLOYEE_LICENSE,
      ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT,
      ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING,
      ROLES_ENUM.READ_ONLY_USER,
      ROLES_ENUM.EXTEND_INVOICES_USER,
      ROLES_ENUM.UPDATE_ACCOUNTS_DATA_USER,
    ];
  }

  override search(): void {
    this.paginationParams.orderBy = 'CreationDate';
    super.search();
  }
  override resetSearch(): void {
    this.paginationParams.orderBy = 'CreationDate';
    super.resetSearch();
  }
  override onPageChange(event: PaginatorState): void {
    this.paginationParams.orderBy = 'CreationDate';
    super.onPageChange(event);
  }
  override exportExcel(fileName: string = 'users.xlsx'): void {
    this.paginationParams.orderBy = 'CreationDate';
    const allDataParams = {
      ...this.paginationParams,
      pageNumber: 1,
      pageSize: CustomValidators.defaultLengths.INT_MAX,
    };

    this.profileService
      .loadInternalUsersPaginated(allDataParams, { ...this.filterModel! })
      .subscribe({
        next: (response) => {
          const fullList = response.list || [];
          if (fullList.length === 0) {
            this.alertsService.showErrorMessage({ messages: ['COMMON.NO_DATA_TO_EXPORT'] });
            return;
          }

          const isRTL = this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;
          const transformedData = fullList.map((item, index) =>
            this.mapModelToExcelRow(item, index)
          );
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
  //#endregion
}
