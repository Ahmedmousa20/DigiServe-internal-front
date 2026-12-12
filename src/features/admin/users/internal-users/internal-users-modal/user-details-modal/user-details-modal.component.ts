import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ApplicationInboxRequestFilter } from '@/models/features/applicationInboxRequest/applicationInboxRequest-filter';
import { userProfile } from '@/models/features/Login/Profile';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginationInfo } from '@/models/shared/response/pagination-info';
import { AccountRouterService } from '@/services/accounts/account-router.service';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { DialogRef } from '@angular/cdk/dialog';
import { CommonModule, DatePipe } from '@angular/common';
import { Component, Inject, inject, Input, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { TableModule } from 'primeng/table';
import { PickButtonComponent } from '@/features/employees/pages/shared-buttons/pick-button/pick-button.component';
import { CompanyService } from '@/services/Orders/company/company.service';
import { Role } from '@/models/auth/Role/Role';

@Component({
  selector: 'app-user-details-modal',
  imports: [
    CommonModule,
    TranslatePipe,
    PaginatorModule,
    DatePipe,
    TableModule,
    PickButtonComponent,
  ],
  templateUrl: './user-details-modal.component.html',
  styleUrl: './user-details-modal.component.scss',
})
export class UserDetailsModalComponent implements OnInit {
  //#region variables
  declare direction: LAYOUT_DIRECTION_ENUM;
  model: InternalUserProfile = new InternalUserProfile();
  /** The user's roles resolved from the role ids UserProfile/internal-users returns. */
  assignedRoles: Role[] = [];

  attendance!: any[];
  first: number = 0;
  rows: number = 10;
  list: any[] = [];
  linkedAccountId!: number;
  paginationInfo: PaginationInfo = new PaginationInfo();
  paginationParams: PaginationParams = new PaginationParams();
  underProcessingStatuses: number[] = [
    APPLICATION_STATUS_ENUM.UnderProcessing,
    APPLICATION_STATUS_ENUM.PendingRequestSelection,
    APPLICATION_STATUS_ENUM.AwaitingResponsibleDecision,
    APPLICATION_STATUS_ENUM.AwaitingManagerDecision,
    APPLICATION_STATUS_ENUM.AwaitingGeneralManagerDecision,
    APPLICATION_STATUS_ENUM.ReturnedAfterCompletingRequirements,
    APPLICATION_STATUS_ENUM.AwaitingModification,
    APPLICATION_STATUS_ENUM.ReturnedAfterModification,
  ];
  //#endregion

  //#region injects
  languageService = inject(LanguageService);
  dialogRef = inject(DialogRef);
  private readonly langService = inject(LanguageService);
  applicationInboxRequestService = inject(ApplicationInboxRequestService);
  statusScopeService = inject(InboxStatusScopeService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  nav = inject(DynamicNavigationService);
  filter = new ApplicationInboxRequestFilter();
  accountRouterService = inject(AccountRouterService);
  companyService = inject(CompanyService);
  //#endregion

  close() {
    this.dialogRef.close(DIALOG_ENUM.OK);
  }

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
  ngOnInit(): void {
    this.model = this.data.model;
    this.assignedRoles = this.resolveAssignedRoles();
    console.log('entityTypeId', this.data.entityTypeId);
    console.log('fkCompanyId', this.data?.fkCompanyId);
    this.loadRequests();
    this.getLinkedAccountIdForCompany();
  }

  //#region helpers
  isArabic() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC;
  }

  /** rolesToUser holds role ids only - map them to the roles passed in the dialog lookups. */
  private resolveAssignedRoles(): Role[] {
    const roles: Role[] = this.data?.lookups?.roles ?? [];
    const ids = ((this.model?.rolesToUser ?? []) as any[]).map((r) =>
      String(typeof r === 'string' ? r : (r?.id ?? r?.Id)).toLowerCase()
    );
    return roles.filter((role) => ids.includes(role.id.toString().toLowerCase()));
  }

  //#endregion

  /** Bind bilingual props from objects (name/nameAr etc.) */
  getArAndEnProprety(item: any, baseProperty: string) {
    return this.languageService.getLocalizedValueDynamic(item, baseProperty);
  }

  onPageChange(event: PaginatorState) {
    this.first = event.first!;
    this.rows = event.rows!;
    this.paginationParams.pageNumber = Math.floor(this.first / this.rows) + 1;
    this.paginationParams.pageSize = this.rows;
    this.loadRequests();
  }

  loadRequests() {
    const allowedStatuses = [
      STATUS_ENUM.LICENSE_ISSUED,
      STATUS_ENUM.CANCELED_REQUEST,
      STATUS_ENUM.REQUEST_REJECTED,
      STATUS_ENUM.PENDING_INVOICE_PAYMENT,
      STATUS_ENUM.PENDING_COMPLETION_OF_REQUIREMENTS,
      STATUS_ENUM.PENDING_REQUEST_SELECTION,
      STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION,
      STATUS_ENUM.AWAITING_MANAGER_DECISION,
      STATUS_ENUM.RETURNED_AFTER_COMPLETING_REQUIREMENTS,
      STATUS_ENUM.AWAITING_MODIFICATION,
      STATUS_ENUM.RETURNED_AFTER_MODIFICATION,
      STATUS_ENUM.RETURNED_FOR_MODIFICATION,
    ];
    this.filter.applicantUnderProcessingStatusIds = allowedStatuses;
    this.filter.creationUserId = this.model.id ?? 0;
    this.filter.isFinalOrders = true;

    if (this.filter.creationUserId) {
      this.applicationInboxRequestService
        .loadPaginated(this.paginationParams, {
          ...this.filter,
        })
        .subscribe({
          next: (result) => {
            this.list = result.list;
            this.paginationInfo = result.paginationInfo;
            this.rows = this.paginationParams.pageSize;
            this.first = (this.paginationParams.pageNumber - 1) * this.paginationParams.pageSize;
            console.log('result', this.list);
            console.log('result', this.paginationInfo);
          },
        });
    }
  }

  getStatusStyle(statusId: number) {
    // BLUE group → "Under Processing"
    if (this.underProcessingStatuses.includes(statusId)) {
      return { badge: 'badge-blue', dot: 'dot-blue' };
    }

    switch (statusId) {
      case APPLICATION_STATUS_ENUM.PendingCompletionOfRequirements:
        return { badge: 'badge-orange', dot: 'dot-orange' };

      case APPLICATION_STATUS_ENUM.PendingInvoicePayment:
        return { badge: 'badge-orange', dot: 'dot-orange' };

      case APPLICATION_STATUS_ENUM.LicenseIssued:
        return { badge: 'badge-green', dot: 'dot-green' };

      case APPLICATION_STATUS_ENUM.RequestClosedPaymentInvoiceExpired:
        // return { badge: 'badge-purple', dot: 'dot-purple' };
        return { badge: 'badge-gray', dot: 'dot-gray' };

      case APPLICATION_STATUS_ENUM.RequestRejected:
        return { badge: 'badge-red', dot: 'dot-red' };

      case APPLICATION_STATUS_ENUM.Draft:
      default:
        return { badge: 'badge-gray', dot: 'dot-gray' };
    }
  }

  canremoveunvisible(statusId: number): boolean {
    return statusId === STATUS_ENUM.PENDING_COMPLETION_OF_REQUIREMENTS;
  }

  hasOnlyReadOnlyRole(): boolean {
    return this.cookieService.hasOnlyReadOnlyRole();
  }
  canPick(item: ApplicationInboxRequest): boolean {
    return this.permissionService.canPick(item, this.cookieService.getUserRole() ?? []);
  }

  canDecide(item: ApplicationInboxRequest): boolean {
    return this.permissionService.canDecide(item, this.cookieService.getUserRole() ?? []);
  }

  openRequest(request: any) {
    this.nav.navigate(request);
    this.close();
  }
  gotToHomeRoute() {
    this.router.navigate([this.nav.gotToHomeRoute()]);
    this.close();
  }

  isManagerOrGeneral(): boolean {
    const roleIds = this.cookieService.getUserRole();
    return (
      roleIds?.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT) ||
      roleIds?.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING)
    );
  }

  makeRequestUnVisibled(request: ApplicationInboxRequest) {
    request.visible = false;
    this.applicationInboxRequestService.update(request).subscribe({
      next: (res: any) => {
        this.navigateToMyOrders();
      },
    });
  }

  navigateToMyOrders() {
    this.router.navigate(['/my-orders']);
    this.close();
  }

  goToPreview(entityTypeId: number, linkedAccountId: number) {
    this.accountRouterService.go(entityTypeId, linkedAccountId);
    this.close();
  }

  getLinkedAccountIdForCompany() {
    this.companyService.getById(this.data?.fkCompanyId).subscribe({
      next: (result: any) => {
        this.linkedAccountId = result?.data?.linkedAccountId;

        console.log('linkedAccountId', this.linkedAccountId);
      },
    });
  }
}
