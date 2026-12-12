import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { RatingModule } from 'primeng/rating';
import { Select } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';

import { MatDialog } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';

import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { RequestActionLogService } from '@/services/Services/request-action-log/request-action-log.service';
import { RequestActionLogFilter } from '@/models/services/request-action-log/request-action-log.filter';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';

import { LINKED_ACCOUNT_STATUS_ENUM } from '@/enums/linked-account-enum';
import { StatusSplitedbycommaService } from '@/models/shared/Services/splited-by-comma.service';
import { LinkedAccountStatusOption } from '@/models/status/linked-account-status-option';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { EnumValue } from '@/models/features/setting/enumValue';

import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import {
  resolveActionTypeBadgeClass,
  resolveActionTypeStyle,
  resolveStatusStyle,
} from '@/utils/general-helper';

@Component({
  selector: 'app-decision-list',
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    RouterModule,
    PaginatorModule,
    DatePickerModule,
    FormsModule,
    Select,
    TabsModule,
    RatingModule,
    TranslatePipe,
  ],
  templateUrl: './decision-list.component.html',
  styleUrl: './decision-list.component.scss',
})
export class DecisionListComponent extends BaseListComponent<
  RequestActionLog,
  DecisionListComponent,
  RequestActionLogService,
  RequestActionLogFilter
> {
  actions: MenuItem[] | undefined;

  filterModel: RequestActionLogFilter = new RequestActionLogFilter();
  dialogSize = { width: '100%', maxWidth: '600px' };
  requestActionLogService = inject(RequestActionLogService);
  override activatedRoute = inject(ActivatedRoute);
  dialog = inject(MatDialog);
  router = inject(Router);
  nav = inject(DynamicNavigationService);
  Splitedbycomma = inject(StatusSplitedbycommaService);
  activationOptions: EnumValue[] = [];
  APPLICATION_STATUS_ENUM = APPLICATION_STATUS_ENUM;
  resolveActionTypeBadgeClass = resolveActionTypeBadgeClass;
  override get service(): RequestActionLogService {
    return this.requestActionLogService;
  }

  override initListComponent(): void {
    this.loadStatusOptions();

    const paginated = this.activatedRoute.snapshot.data['list'] as PaginatedList<RequestActionLog>;
    (this as PaginatedList<RequestActionLog>).list = paginated?.list ?? [];
    (this as PaginatedList<RequestActionLog>).paginationInfo = paginated?.paginationInfo ?? {
      totalItems: 0,
      pageSize: this.rows,
      currentPage: 1,
    };
    console.log('paginated', paginated);
  }

  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'DECISIONS_LOG.PAGE_TITLE' }];
  }

  override openDialog(model: RequestActionLog): void {}

  protected override mapModelToExcelRow(model: RequestActionLog): { [key: string]: any } {
    return {
      [this.translateService.instant('DECISIONS_LOG.TABLE.REQUEST_NUMBER_HEADER')]:
        model.applicationNumber ?? model.requestNumber ?? '-',

      [this.translateService.instant('DECISIONS_LOG.TABLE.TAKEN_DECISION_HEADER')]:
        this.getArAndEnProprety(model.actionType, 'name') ?? '-',

      [this.translateService.instant('DECISIONS_LOG.TABLE.DECISION_DATE_HEADER')]:
        model.creationDate ? new Date(model.creationDate as any).toLocaleDateString('en-CA') : '-',

      [this.translateService.instant('DECISIONS_LOG.TABLE.CURRENT_STATUS_HEADER')]:
        this.getArAndEnProprety(model.status, 'name') ?? '-',
    };
  }

  gotToHomeRoute() {
    this.router.navigate([this.nav.gotToHomeRoute()]);
  }

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  private loadStatusOptions() {
    const statusIds = [
      LINKED_ACCOUNT_STATUS_ENUM.PENDING_COMPLETION_OF_REQUIREMENTS, // 3
      LINKED_ACCOUNT_STATUS_ENUM.WAITING_FOR_INVOICE_PAYMENT, // 4
      LINKED_ACCOUNT_STATUS_ENUM.LICENSE_ISSUED, // 5
      LINKED_ACCOUNT_STATUS_ENUM.REQUEST_CLOSED_PAYMENT_INVOICE_EXPIRED, // 6
      LINKED_ACCOUNT_STATUS_ENUM.REQUEST_REJECTED, // 7
      LINKED_ACCOUNT_STATUS_ENUM.PENDING_REQUEST_SELECTION, // 9
      LINKED_ACCOUNT_STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION, // 10
      LINKED_ACCOUNT_STATUS_ENUM.AWAITING_MANAGER_DECISION, // 11
      LINKED_ACCOUNT_STATUS_ENUM.AWAITING_GENERAL_MANAGER_DECISION, // 12
      LINKED_ACCOUNT_STATUS_ENUM.RETURNED_AFTER_COMPLETING_REQUIREMENTS, // 13
      LINKED_ACCOUNT_STATUS_ENUM.AWAITING_MODIFICATION, // 14
      LINKED_ACCOUNT_STATUS_ENUM.RETURNED_AFTER_MODIFICATION, // 15

      LINKED_ACCOUNT_STATUS_ENUM.CANCELED_REQUEST, // 19
    ];

    this.Splitedbycomma.getStatusOptions(statusIds).subscribe({
      next: (options) => (this.activationOptions = options ?? []),
      error: (err) => console.error('Failed to load status options', err),
    });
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
    return resolveStatusStyle(statusId, this.APPLICATION_STATUS_ENUM, this.underProcessingStatuses);
  }

  getActionTypeStyle(actionTypeId: number) {
    return resolveActionTypeStyle(actionTypeId);
  }

  getPropertyName() {
    return this.langService.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH ? 'nameEn' : 'nameAr';
  }
}
