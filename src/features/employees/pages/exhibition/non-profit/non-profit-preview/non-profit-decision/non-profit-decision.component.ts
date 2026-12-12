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
import { EditLocationModalComponent } from '../modals/edit-location-modal/edit-location-modal.component';
import { EditEventNameComponent } from '../modals/edit-event-name/edit-event-name.component';
import { EditEventDateComponent } from '../../../introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
@Component({
  selector: 'app-non-profit-decision',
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
    DecisionAndAgreementComponent,
  ],
  templateUrl: './non-profit-decision.component.html',
  styleUrl: './non-profit-decision.component.scss',
})
export class NonProfitDecisionComponent {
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
  openEditNameModal(): void {
    const dialogRef = this.dialog.open(EditEventNameComponent as any, this.dialogSize);
    dialogRef.afterClosed().subscribe();
  }
  openEditLocationModal(): void {
    const dialogRef = this.dialog.open(EditLocationModalComponent as any, this.dialogSize);
    dialogRef.afterClosed().subscribe();
  }
  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { serviceTypeId: SERVICE_TYPE_ENUM.CHARITABLE },
    });
    dialogRef.afterClosed().subscribe();
  }
}
