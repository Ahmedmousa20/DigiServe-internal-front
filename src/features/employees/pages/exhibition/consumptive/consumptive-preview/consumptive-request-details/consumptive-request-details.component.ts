import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { MatDialog } from '@angular/material/dialog';
import { SelectModule } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { TabsModule } from 'primeng/tabs';
import { DecisionAndAgreementComponent } from '@/features/employees/pages/meeting/shared-meeting-component/decision-and-agreement/decision-and-agreement.component';
import { DecisionLogTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { PillPaymentTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { RequestsModificationAndRelatedRequestsTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component';
import { AuditHistoryTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/audit-history-tab/audit-history-tab.component';
import { RequestInfoComponent } from '@/features/employees/pages/meeting/shared-meeting-component/request-info/request-info.component';
import { TakeDecisionComponent } from '@/features/employees/pages/meeting/shared-meeting-component/take-decision/take-decision.component';
@Component({
  selector: 'app-cosumptive-request-details',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    Textarea,
    TabsModule,
    DecisionAndAgreementComponent,
    DecisionLogTabComponent,
    PillPaymentTabComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    AuditHistoryTabComponent,
    RequestInfoComponent,
    TakeDecisionComponent,
  ],
  templateUrl: './consumptive-request-details.component.html',
  styleUrl: './consumptive-request-details.component.scss',
})
export class CosumptiveRequestDetailsComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  dialog = inject(MatDialog);
  items: MenuItem[] | undefined;

  attendance: any[] = [];

  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
  }
}
