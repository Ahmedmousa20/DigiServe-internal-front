import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { MatDialog } from '@angular/material/dialog';
import { SelectModule } from 'primeng/select';
import { Textarea } from 'primeng/textarea';

import { TabsModule } from 'primeng/tabs';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { EditEventDateComponent } from '../../../exhibition/introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { EditNameModalComponent } from '../../shared-meeting-component/edit-name-modal/edit-name-modal.component';
import { RequestInfoComponent } from "../../shared-meeting-component/request-info/request-info.component";
import { TakeDecisionComponent } from "../../shared-meeting-component/take-decision/take-decision.component";
import { DecisionLogTabComponent } from "../../shared-meeting-component/decision-log-tab/decision-log-tab.component";
import { PillPaymentTabComponent } from "../../shared-meeting-component/pill-payment-tab/pill-payment-tab.component";
import { RequestsModificationAndRelatedRequestsTabComponent } from "../../shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component";
import { AuditHistoryTabComponent } from "../../shared-meeting-component/audit-history-tab/audit-history-tab.component";
import { DecisionAndAgreementComponent } from "../../shared-meeting-component/decision-and-agreement/decision-and-agreement.component";

@Component({
  selector: 'app-meeting-request-details',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    TabsModule,
    DatePickerModule,
    InputTextModule,
    RequestInfoComponent,
    TakeDecisionComponent,
    DecisionLogTabComponent,
    PillPaymentTabComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    AuditHistoryTabComponent,
    DecisionAndAgreementComponent
],
  templateUrl: './meeting-request-details.component.html',
  styleUrl: './meeting-request-details.component.scss',
})
export class MeetingRequestDetailsComponent {
  tabValue: string = '0';
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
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
      data: { serviceTypeId: SERVICE_TYPE_ENUM.GATHERING },
    });
    dialogRef.afterClosed().subscribe();
  }
  openEditNameModal(): void {
    const dialogRef = this.dialog.open(EditNameModalComponent as any, this.dialogSize);
    dialogRef.afterClosed().subscribe();
  }

}
