import { Component, inject, Input } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { DatePickerModule } from 'primeng/datepicker';
import { Select } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { Visa } from '@/models/features/visa/visa';
import { VisaFilter } from '@/models/features/visa/visa-filter';
import { VisaService } from '@/services/features/visa/visa.service';
import { BaseLookupModel } from '@/features/admin/lookups/base-lookup-model';
import { userProfile } from '@/models/features/Login/Profile';
import { EntityType } from '@/models/features/setting/EntityType/entity-type';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';

import { CookieService } from '@/services/shared/cookie.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { STATUS_ENUM } from '@/enums/status-enum';
import { Router } from '@angular/router';
import { PickButtonComponent } from '../../shared-buttons/pick-button/pick-button.component';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { ConfirmationService } from '@/services/shared/confirmation.service';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';

@Component({
  selector: 'app-visa-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    DatePickerModule,
    Select,
    InputTextModule,
    PaginatorModule,
    TranslatePipe,
    PickButtonComponent,
  ],
  templateUrl: './visa-list.component.html',
  styleUrl: './visa-list.component.scss',
  providers: [DatePipe],
})
export class VisaListComponent extends BaseListComponent<Visa, any, VisaService, VisaFilter> {
  override dialogSize: any;

  @Input() statuses: BaseLookupModel[] = [];
  @Input() services: BaseLookupModel[] = [];
  @Input() responsibleUsers: userProfile[] = [];
  @Input() entityTypes: EntityType[] = [];
  @Input() managerUsers: userProfile[] = [];
  @Input() generalManagerUsers: userProfile[] = [];
  @Input() processOptions: BaseLookupModel[] = [];

  private visaService = inject(VisaService);
  private inbocService = inject(ApplicationInboxRequestService);
  private _filterModel = new VisaFilter();
  datePipe = inject(DatePipe);

  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  nav = inject(DynamicNavigationService);
  statusScopeService = inject(InboxStatusScopeService);
  confirmationService = inject(ConfirmationService);

  router = inject(Router);

  APPLICATION_STATUS_ENUM = APPLICATION_STATUS_ENUM;

  override get filterModel(): VisaFilter {
    return this._filterModel;
  }
  override set filterModel(val: VisaFilter) {
    this._filterModel = val;
  }
  override get service(): VisaService {
    return this.visaService;
  }

  override openDialog(nationality: Visa): void { }

  override initListComponent(): void {
    this.paginationParams.orderBy = 'CreationDate';
    this.paginationParams.sortDir = 'DESC';
    this.paginationInfo = { totalItems: 0 } as any;
    this.filterModel.visible = true;
    this.search();
  }

  protected override getBreadcrumbKeys(): {
    labelKey: string;
    icon?: string;
    routerLink?: string;
  }[] {
    return [];
  }

  protected override mapModelToExcelRow(model: Visa, index: number): { [key: string]: any } {
    return {
      [this.translateService.instant('VISA_LIST.TABLE_HEADERS.REQUEST_NUMBER')]:
        model.applicationNumber,
      [this.translateService.instant('VISA_LIST.TABLE_HEADERS.CREATION_DATE')]: model.creationDate
        ? this.datePipe.transform(model.creationDate, 'dd/MM/yyyy HH:mm')
        : '',
      [this.translateService.instant('VISA_LIST.TABLE_HEADERS.REQUESTING_ENTITY')]:
        model.entityName(),
      [this.translateService.instant('VISA_LIST.TABLE_HEADERS.EVENT_TYPE')]: model.getServiceName(),
      [this.translateService.instant('VISA_LIST.TABLE_HEADERS.REQUEST_STATUS')]: model.statusName(),
    };
  }

  isManagerOrGeneral() {
    return false;
  }

  getStatusStyle(statusId: number) {
    switch (statusId) {
      case this.APPLICATION_STATUS_ENUM.PendingCompletionOfRequirements:
        return { badge: 'badge-orange', dot: 'dot-orange' };

      case this.APPLICATION_STATUS_ENUM.PendingInvoicePayment:
        return { badge: 'badge-orange', dot: 'dot-orange' };

      case this.APPLICATION_STATUS_ENUM.LicenseIssued:
        return { badge: 'badge-green', dot: 'dot-green' };

      case this.APPLICATION_STATUS_ENUM.RequestClosedPaymentInvoiceExpired:
        return { badge: 'badge-gray', dot: 'dot-gray' };

      case this.APPLICATION_STATUS_ENUM.RequestRejected:
        return { badge: 'badge-red', dot: 'dot-red' };

      case this.APPLICATION_STATUS_ENUM.Draft:
      default:
        return { badge: 'badge-gray', dot: 'dot-gray' };
    }
  }

  override resetSearch(isStoredProcedure?: boolean, filterModel?: VisaFilter | undefined): void {
    this.filterModel = new VisaFilter();
    this.filterModel.visible = true;
    super.resetSearch(isStoredProcedure, this.filterModel);
  }

  override exportExcel(
    fileName?: string,
    isStoredProcedure?: boolean,
    _isSearchClicked?: boolean,
    _isFilterSend?: boolean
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

  override onPageChange(event: PaginatorState, isStoredProcedure?: boolean): void {
    super.onPageChange(event, isStoredProcedure, 'creationDate');
  }

  reloadResolver() {
    super.search();
  }

  canremoveunvisible(statusId: number): boolean {
    return (
      statusId === STATUS_ENUM.PENDING_COMPLETION_OF_REQUIREMENTS ||
      statusId === STATUS_ENUM.RETURNED_TO_THE_ORGANIZER_TO_CORRECT_THE_CIVIL_DEFENSE_REQUIREMENTS
    );
  }

  hasOnlyReadOnlyRole(): boolean {
    return this.cookieService.hasOnlyReadOnlyRole();
  }

  canPick(item: any): boolean {
    return this.permissionService.canPick(item, this.cookieService.getUserRole() ?? []);
  }

  canDecide(item: any): boolean {
    return this.permissionService.canDecide(item, this.cookieService.getUserRole() ?? []);
  }

  isInternalLicenseUser(): boolean {
    return this.permissionService.isInternalLicenseUser(this.cookieService.getUserRole() ?? []);
  }

  openRequest(request: any) {
    this.router.navigate(['/visa-list-details', request.fkServiceId, request.requestNumber]);
  }

  gotToHomeRoute() {
    this.router.navigate([this.nav.gotToHomeRoute()]);
  }

  makeRequestUnVisibled(request: any) {
    const dialogRef = this.confirmationService.open({
      messages: ['COMMON.CONFIRM_DELETE'],
      confirmText: 'COMMON.OK',
      cancelText: 'COMMON.CANCEL',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === DIALOG_ENUM.OK) {
        this.inbocService.setVisibility(request.requestNumber, false).subscribe({
          next: () => {
            request.visible = false;
            this.search();
          },
        });
      }
    });
  }

  getlookupPropName() {
    return this.translateService.currentLang === 'en' ? 'name' : 'nameAr';
  }

  getStatusPropName() {
    return this.translateService.currentLang === 'en' ? 'nameEn' : 'nameAr';
  }

  getResponsibleUserPropName() {
    return this.translateService.currentLang === 'en' ? 'fullNameEn' : 'fullNameAr';
  }

  searchData() {
    this.search();
  }

  override search(isStoredProcedure?: boolean): void {
    const roleIds = this.cookieService.getUserRole();
    const allowedStatuses = this.statusScopeService.getStatusesByRoles(roleIds);
    this.filterModel.applicantUnderProcessingStatusIds = allowedStatuses;
    this.filterModel.visible = true;
    super.search(isStoredProcedure);
  }
}
