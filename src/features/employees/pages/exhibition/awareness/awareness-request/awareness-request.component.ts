import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { TabsModule } from 'primeng/tabs';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { AuditLogsComponent } from '../../shared/request-shared/audit-logs/audit-logs.component';
import { DecisionLogComponent } from '../../shared/request-shared/decision-log/decision-log.component';
import { DeclarationsAndApprovalsComponent } from '../../shared/request-shared/declarations-and-approvals/declarations-and-approvals.component';
import { EventSupportingAttachmentsComponent } from '../../shared/request-shared/event-supporting-attachments/event-supporting-attachments.component';
import { LatestRequestDecisionsComponent } from '../../shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { ModificationRequestsComponent } from '../../shared/request-shared/modification-requests/modification-requests.component';
import { PageHeaderComponent } from '../../shared/request-shared/page-header/page-header.component';
import { PaymentInvoiceDetailsComponent } from '../../shared/request-shared/payment-invoice-details/payment-invoice-details.component';
import { TakeDecisionComponent } from '../../shared/request-shared/take-decision/take-decision.component';
import { EventScheduleComponent } from '../../shared/request-shared/event-schedule/event-schedule.component';
import { EventOwnerComponent } from '../../shared/request-shared/event-owner/event-owner.component';

@Component({
  selector: 'app-awareness-request',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    TabsModule,
    DatePickerModule,
    InputTextModule,
    AuditLogsComponent,
    DecisionLogComponent,
    DeclarationsAndApprovalsComponent,
    EventSupportingAttachmentsComponent,
    LatestRequestDecisionsComponent,
    ModificationRequestsComponent,
    PageHeaderComponent,
    PaymentInvoiceDetailsComponent,
    TakeDecisionComponent,
    EventScheduleComponent,
    EventOwnerComponent
  ],
  templateUrl: './awareness-request.component.html',
  styleUrl: './awareness-request.component.scss',
})
export class AwarenessRequestComponent {
  tabValue: string = '0';
  items: MenuItem[] | undefined;

  attendance: any[] = [];

  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
  }
}
