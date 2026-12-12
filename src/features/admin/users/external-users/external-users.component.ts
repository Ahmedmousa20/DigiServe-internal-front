import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PaginatorModule } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { userProfile } from '@/models/features/Login/Profile';
import { ProfileFilter } from '@/models/features/Login/Profile-filter';
import { ProfileService } from '@/services/Login/Profile.service';
import { LanguageService } from '@/services/shared/language.service';
import { InternalUsersModalComponent } from '../internal-users/internal-users-modal/internal-users-modal/internal-users-modal.component';
import { TranslatePipe } from '@ngx-translate/core';
import * as XLSX from 'xlsx';
import { CustomValidators } from '@/validators/custom-validators';
import { ExternalUsersModalComponent } from './external-users-modal/external-users-modal.component';
import { ACCOUNT_STATUS_OPTIONS, AccountStatusOption } from '@/enums/account-status-option';
import ExternalUser from '@/models/features/Login/external-user';
import { AuthService } from '@/services/auth/auth.service';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';

@Component({
  selector: 'app-external-users',
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    RouterModule,
    CommonModule,
    PaginatorModule,
    FormsModule,
    Select,
    TabsModule,
    FormsModule,
    RatingModule,
    TranslatePipe,
  ],
  templateUrl: './external-users.component.html',
  styleUrl: './external-users.component.scss',
})
export class ExternalUsersComponent extends BaseListComponent<
  userProfile,
  InternalUsersModalComponent,
  ProfileService,
  ProfileFilter
> {
  //#region variables
  languageService = inject(LanguageService);
  filterModel: ProfileFilter = new ProfileFilter();
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  value!: number;
  actions: MenuItem[] | undefined;
  cities: Lookup[] = [];
  regions: Lookup[] = [];
  nationalities: Lookup[] = [];
  educationLevels: Lookup[] = [];
  genders: Lookup[] = [];
  //#endregion

  //#region injects
  dialog = inject(MatDialog);
  accountStatusOptions: AccountStatusOption[] = ACCOUNT_STATUS_OPTIONS;
  authService = inject(AuthService);
  profileService = inject(ProfileService);

  //#endregion

  //#region overrides
  override get service(): ProfileService {
    return this.profileService;
  }
  override initListComponent(): void {
    this.authService.getAllRegisterLookup().subscribe((res) => {
      console.log('lookups', res);
      if (res && res.length) {
        this.cities = res.filter((x) => x.fkLookupTypeId === LOOKUP_TYPE_ENUM.CITY);
        this.regions = res.filter((x) => x.fkLookupTypeId === LOOKUP_TYPE_ENUM.REGION);
        this.nationalities = res.filter((x) => x.fkLookupTypeId === LOOKUP_TYPE_ENUM.NATIONALITY);
        this.educationLevels = res.filter(
          (x) => x.fkLookupTypeId === LOOKUP_TYPE_ENUM.EDUCATIONAL_LEVEL
        );
        this.genders = res.filter((x) => x.fkLookupTypeId === LOOKUP_TYPE_ENUM.GENDER);
      }
    });
  }
  override loadList() {
    return this.service.loadExternalUsersPaginated(this.paginationParams, {
      ...this.filterModel!,
    });
  }

  protected override getBreadcrumbKeys(): {
    labelKey: string;
    icon?: string;
    routerLink?: string;
  }[] {
    return [{ labelKey: 'USER_MANAGEMENT.USERS' }];
  }
  protected override mapModelToExcelRow(model: userProfile): { [key: string]: any } {
    const externalUser = this.mapExternalUserLookups(model);
    return {
      [this.translateService.instant('EXTERNAL_USER.FULL_NAME')]: this.isEnglish()
        ? externalUser.fullNameEn
        : externalUser.fullNameAr,
      [this.translateService.instant('EXTERNAL_USER.NATIONAL_ID')]: externalUser.nationalId,
      [this.translateService.instant('EXTERNAL_USER.EMAIL')]: externalUser.email,
      [this.translateService.instant('EXTERNAL_USER.PHONE_NUMBER')]: externalUser.phoneNumber,
      // [this.translateService.instant('EXTERNAL_USER.NATIONALITY')]: this.isEnglish()
      //   ? externalUser.nationalityNameEn
      //   : externalUser.nationalityNameAr,
      // [this.translateService.instant('EXTERNAL_USER.GENDER')]: this.isEnglish()
      //   ? externalUser.genderEn
      //   : externalUser.genderAr,
      // [this.translateService.instant('EXTERNAL_USER.EDUCATION_LEVEL')]: this.isEnglish()
      //   ? externalUser.educationLevelEn
      //   : externalUser.educationLevelAr,
      // [this.translateService.instant('EXTERNAL_USER.REGION')]: this.isEnglish()
      //   ? externalUser.regionNameEn
      //   : externalUser.regionNameAr,
      // [this.translateService.instant('EXTERNAL_USER.CITY')]: this.isEnglish()
      //   ? externalUser.cityEn
      //   : externalUser.cityAr,
    };
  }
  //#endregion

  openDialog(model: ExternalUser): void {
    const externalUser = this.mapExternalUserLookups(model);

    this.matDialog.open(ExternalUsersModalComponent as any, {
      data: { model: externalUser },
      width: '100%',
      maxWidth: '1024px',
    });
  }

  //#region helpers
  isEnglish() {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  getlookupPropName() {
    return this.isEnglish() ? 'lookupEn' : 'lookupAr';
  }
  override exportExcel(fileName: string = 'AttendanceReports.xlsx'): void {
    const allDataParams = {
      ...this.paginationParams,
      pageNumber: 1,
      pageSize: CustomValidators.defaultLengths.INT_MAX,
    };

    this.service
      .loadExternalUsersPaginated(allDataParams, {
        ...this.filterModel!,
      })
      .subscribe({
        next: (response) => {
          const fullList = response.list || [];
          if (fullList.length === 0) {
            this.alertsService.showErrorMessage({ messages: ['COMMON.NO_DATA_TO_EXPORT'] });
            return;
          }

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
  //#endregion
  get langOptionLabel(): string {
    const lang = this.languageService.getCurrentLanguage();
    return lang === LANGUAGE_ENUM.ARABIC ? 'nameAr' : 'nameEn';
  }

  private mapExternalUserLookups(model: ExternalUser): ExternalUser {
    const user = { ...model }; // clone to avoid mutating the original

    user.cityAr = this.cities.find((x) => x.id === model.fkCityId)?.lookupAr;
    user.cityEn = this.cities.find((x) => x.id === model.fkCityId)?.lookupEn;

    user.regionNameAr = this.regions.find((x) => x.id === model.regionId)?.lookupAr;
    user.regionNameEn = this.regions.find((x) => x.id === model.regionId)?.lookupEn;

    user.nationalityNameAr = this.nationalities.find((x) => x.id === model.nationalityId)?.lookupAr;
    user.nationalityNameEn = this.nationalities.find((x) => x.id === model.nationalityId)?.lookupEn;

    user.educationLevelAr = this.educationLevels.find(
      (x) => x.id === model.educationLevelId
    )?.lookupAr;
    user.educationLevelEn = this.educationLevels.find(
      (x) => x.id === model.educationLevelId
    )?.lookupEn;

    user.genderAr = this.genders.find((x) => x.id === model.fkGenderId)?.lookupAr;
    user.genderEn = this.genders.find((x) => x.id === model.fkGenderId)?.lookupEn;

    return user;
  }
}
