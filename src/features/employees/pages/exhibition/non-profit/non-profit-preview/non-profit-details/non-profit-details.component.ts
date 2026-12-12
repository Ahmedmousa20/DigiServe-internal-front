import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { MatDialog } from '@angular/material/dialog';
import { SelectModule } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { TabsModule } from 'primeng/tabs';
import { TakeDecisionComponent } from '@/features/employees/pages/meeting/shared-meeting-component/take-decision/take-decision.component';
import { AuditHistoryTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/audit-history-tab/audit-history-tab.component';
import { RequestsModificationAndRelatedRequestsTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component';
import { PillPaymentTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionLogTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { RequestInfoComponent } from '@/features/employees/pages/meeting/shared-meeting-component/request-info/request-info.component';
import { DecisionAndAgreementComponent } from '@/features/employees/pages/meeting/shared-meeting-component/decision-and-agreement/decision-and-agreement.component';
import { EditEventDateComponent } from '../../../introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { EditNameModalComponent } from '@/features/employees/pages/meeting/shared-meeting-component/edit-name-modal/edit-name-modal.component';

@Component({
  selector: 'app-non-profit-details',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    Textarea,
    TakeDecisionComponent,
    AuditHistoryTabComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    PillPaymentTabComponent,
    DecisionLogTabComponent,
    TabsModule,
    RequestInfoComponent,
    DecisionAndAgreementComponent
  ],
  templateUrl: './non-profit-details.component.html',
  styleUrl: './non-profit-details.component.scss'
})
export class NonProfitDetailsComponent {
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
  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { serviceTypeId: SERVICE_TYPE_ENUM.CHARITABLE },
    });
    dialogRef.afterClosed().subscribe();
  }
  openEditNameModal(): void {
    const dialogRef = this.dialog.open(EditNameModalComponent as any, this.dialogSize);
    dialogRef.afterClosed().subscribe();
  }
}
