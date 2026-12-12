import { Component, Inject, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LanguageService } from '@/services/shared/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule, DatePipe } from '@angular/common';
import { userProfile } from '@/models/features/Login/Profile';
import { TableModule } from 'primeng/table';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ApplicationInboxRequestFilter } from '@/models/features/applicationInboxRequest/applicationInboxRequest-filter';
import { AccountRouterService } from '@/services/accounts/account-router.service';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { CookieService } from '@/services/shared/cookie.service';
import { Router, ActivatedRoute } from '@angular/router';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginationInfo } from '@/models/shared/response/pagination-info';
import { PickButtonComponent } from '../../../shared-buttons/pick-button/pick-button.component';

@Component({
  selector: 'app-user-deatils-modal',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    DatePipe,
    TableModule,
    PaginatorModule,
    PickButtonComponent,
  ],
  templateUrl: './user-deatils-modal.component.html',
  styleUrl: './user-deatils-modal.component.scss',
})
export class UserDeatilsModalComponent {
  langService = inject(LanguageService);
  first: number = 0;
  rows: number = 10;
  attendance!: any[];
  applicationInboxRequestService = inject(ApplicationInboxRequestService);
  statusScopeService = inject(InboxStatusScopeService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  nav = inject(DynamicNavigationService);
  filter = new ApplicationInboxRequestFilter();
  accountRouterService = inject(AccountRouterService);
  list: any[] = [];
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
  ngOnInit() {
    this.attendance = [
      {
        titleAr: 'سياستنا و خصوصيتنا',
        titleEn: 'Our Policy and Privacy',
      },
    ];

    this.loadRequests();
  }
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: userProfile,
    private dialogRef: MatDialogRef<UserDeatilsModalComponent>
  ) {}

  close() {
    this.dialogRef.close();
  }
  /** Bind bilingual props from objects (name/nameAr etc.) */
  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getLocalizedValueDynamic(item, baseProperty);
  }

  onPageChange(event: PaginatorState) {
    this.first = event.first!;
    this.rows = event.rows!;
    this.paginationParams.pageNumber = Math.floor(this.first / this.rows) + 1;
    this.paginationParams.pageSize = this.rows;
    this.loadRequests();
  }

  loadRequests() {
    const allowedStatuses = this.statusScopeService.getStatusesByRoles(
      this.cookieService.getUserRole()
    );
    this.filter.creationUserId = this.data.id ?? 0;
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
  }

  goToPreview(entityTypeId: number, linkedAccountId: number) {
    this.accountRouterService.go(entityTypeId, linkedAccountId);
  }
}
