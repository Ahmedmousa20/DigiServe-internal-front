import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { TabsModule } from 'primeng/tabs';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { AuditLogsComponent } from '../shared/audit-logs/audit-logs.component';
import { ModificationRequestsComponent } from '../shared/modification-requests/modification-requests.component';
import { PaymentInvoiceDetailsComponent } from '../shared/payment-invoice-details/payment-invoice-details.component';
import { DecisionLogComponent } from '../shared/decision-log/decision-log.component';
import { PageHeaderComponent } from '../shared/page-header/page-header.component';
import { LatestRequestDecisionsComponent } from '../shared/latest-request-decisions/latest-request-decisions.component';
import { DeclarationsAndApprovalsComponent } from '../shared/declarations-and-approvals/declarations-and-approvals.component';
import { EventSupportingAttachmentsComponent } from '../shared/event-supporting-attachments/event-supporting-attachments.component';
import { SpeakersDataComponent } from '../shared/speakers-data/speakers-data.component';
import { HostVenueComponent } from '../shared/host-venue/host-venue.component';
import { OwnerAndStaffComponent } from '../shared/owner-and-staff/owner-and-staff.component';
import { EventScheduleComponent } from '../shared/event-schedule/event-schedule.component';
import { AttendeesComponent } from '../shared/attendees/attendees.component';
import { ConferenceParticipantsComponent } from '../conference/conference-sections/conference-participants/conference-participants.component';
import { CategoryAndTitleComponent } from '../shared/category-and-title/category-and-title.component';

@Component({
  selector: 'app-forum-request',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    Textarea,
    TabsModule,
    DatePickerModule,
    InputTextModule,
    AuditLogsComponent,
    ModificationRequestsComponent,
    PaymentInvoiceDetailsComponent,
    DecisionLogComponent,
    PageHeaderComponent,
    LatestRequestDecisionsComponent,
    DeclarationsAndApprovalsComponent,
    EventSupportingAttachmentsComponent,
    SpeakersDataComponent,
    HostVenueComponent,
    OwnerAndStaffComponent,
    EventScheduleComponent,
    AttendeesComponent,
    ConferenceParticipantsComponent,
    CategoryAndTitleComponent
  ],
  templateUrl: './forum-request.component.html',
  styleUrl: './forum-request.component.scss'
})
export class ForumRequestComponent {
  tabValue: string = '0';
  items: MenuItem[] | undefined;

  attendance: any[] = [];

  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
  }
}
