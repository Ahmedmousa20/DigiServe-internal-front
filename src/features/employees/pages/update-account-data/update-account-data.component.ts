import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { ExternalAccountData } from '@/models/features/accounts/external-account-data/external-account-data';
import { ExternalAccountDataFilter } from '@/models/features/accounts/external-account-data/external-account-data.filter';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { ExternalAccountDataService } from '@/services/accounts/external-account-data.service';
import { AuthService } from '@/services/auth/auth.service';
import { CookieService } from '@/services/shared/cookie.service';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule } from 'primeng/paginator';
import { TableModule } from 'primeng/table';
import { UpdateAccountDataModalComponent } from './update-account-data-modal/update-account-data-modal.component';

@Component({
  selector: 'app-update-account-data',
  standalone: true,
  imports: [
    TranslateModule,
    FormsModule,
    InputTextModule,
    TableModule,
    PaginatorModule,
    PageBreadcrumbComponent,
  ],
  templateUrl: './update-account-data.component.html',
  styleUrl: './update-account-data.component.scss',
})
export class UpdateAccountDataComponent extends BaseListComponent<
  ExternalAccountData,
  UpdateAccountDataModalComponent,
  ExternalAccountDataService,
  ExternalAccountDataFilter
> {
  private readonly externalAccountDataService = inject(ExternalAccountDataService);
  private readonly authService = inject(AuthService);
  private readonly cookieService = inject(CookieService);

  filterModel: ExternalAccountDataFilter = new ExternalAccountDataFilter();
  dialogSize = { width: '100%', maxWidth: '1128px' };
  nationalities: Lookup[] = [];

  override get service(): ExternalAccountDataService {
    return this.externalAccountDataService;
  }

  override initListComponent(): void {
    this.authService.getAllRegisterLookup().subscribe((lookups) => {
      this.nationalities = (lookups ?? []).filter(
        (x) => x.fkLookupTypeId === LOOKUP_TYPE_ENUM.NATIONALITY
      );
    });
  }

  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'UPDATE_ACCOUNT_DATA.TITLE' }];
  }

  // The backend enforces the same rule; this only hides an action that would be refused.
  canEdit(): boolean {
    return this.cookieService.canUpdateAccountsData();
  }

  override openDialog(model: ExternalAccountData): void {
    this.openBaseDialog(UpdateAccountDataModalComponent as any, model, ViewModeEnum.EDIT, false, {
      nationalities: this.nationalities,
    });
  }

  back(): void {
    this.routerService.navigate([this.dynamicNavigationService.gotToHomeRoute()]);
  }

  protected override mapModelToExcelRow(model: ExternalAccountData): { [key: string]: any } {
    return {
      [this.translateService.instant('UPDATE_ACCOUNT_DATA.USERNAME')]: model.userName ?? '-',
      [this.translateService.instant('UPDATE_ACCOUNT_DATA.COMMERCIAL_REGISTER_NUMBER')]:
        model.commercialRecords?.join(', ') || '-',
      [this.translateService.instant('UPDATE_ACCOUNT_DATA.MOBILE_NUMBER')]:
        model.phoneNumber ?? '-',
      [this.translateService.instant('UPDATE_ACCOUNT_DATA.ID_NUMBER')]: model.nationalId ?? '-',
      [this.translateService.instant('UPDATE_ACCOUNT_DATA.EMAIL')]: model.email ?? '-',
      [this.translateService.instant('UPDATE_ACCOUNT_DATA.REQUEST_NUMBER')]:
        model.requestNumbers?.join(', ') || '-',
    };
  }
}
