import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { TabsModule } from 'primeng/tabs';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { AuditLogsComponent } from '../../shared/audit-logs/audit-logs.component';
import { ModificationRequestsComponent } from '../../shared/modification-requests/modification-requests.component';
import { PaymentInvoiceDetailsComponent } from '../../shared/payment-invoice-details/payment-invoice-details.component';
import { DecisionLogComponent } from '../../shared/decision-log/decision-log.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { LatestRequestDecisionsComponent } from '../../../exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { DeclarationsAndApprovalsComponent } from '../../shared/declarations-and-approvals/declarations-and-approvals.component';
import { EventSupportingAttachmentsComponent } from '../../shared/event-supporting-attachments/event-supporting-attachments.component';
import { SpeakersDataComponent } from '../../shared/speakers-data/speakers-data.component';
import { HostVenueComponent } from '../../shared/host-venue/host-venue.component';
import { OwnerAndStaffComponent } from '../../shared/owner-and-staff/owner-and-staff.component';
import { EventScheduleComponent } from '../../shared/event-schedule/event-schedule.component';
import { AttendeesComponent } from '../../shared/attendees/attendees.component';
import { ConferenceParticipantsComponent } from '../conference-sections/conference-participants/conference-participants.component';
import { CategoryAndTitleComponent } from '../../shared/category-and-title/category-and-title.component';
import { ConferenceService } from '@/services/features/summit/conference/conference.service';
import { RegionService } from '@/services/lookups/region.service';
import { AlertService } from '@/services/shared/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { Conference } from '@/models/features/summit/conference/conference';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { serviceAttachment } from '@/models/services/workshops/new/WorkshopReadModel';
import { formatDateToISO } from '@/utils/general-helper';
import { EditEventDateComponent } from '../../../exhibition/introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { EditLocationModalComponent } from '../../../exhibition/introductory/introductory-preview/modals/edit-location-modal/edit-location-modal.component';
import { EditNameModalComponent } from '../../../meeting/shared-meeting-component/edit-name-modal/edit-name-modal.component';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../../meeting/shared-meeting-component/request-info/request-info.component';
import { CommercialPreviewAttendanceComponent } from '../../../exhibition/commercial/commercial-preview/commercial-preview-sections/commercial-preview-attendance/commercial-preview-attendance.component';
import { DateComponent } from '../../../exhibition/shared/order-data-shared/date/date.component';
import { EventManagerComponent } from '../../../exhibition/shared/order-data-shared/event-manager/event-manager.component';
import { SummitDataAndParticipantComponent } from '../../accompanying-commercial/accompanying-decision-sections/summit-data-and-participant/summit-data-and-participant.component';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { AttachmentMultiFilePreviewComponent } from '../../../../../../shared/file-upload/attachment-multi-file-preview/attachment-multi-file-preview.component';
import { ExhibitionDecisionAndAgreementComponent } from '../../../exhibition/shared/order-data-shared/exhibition-decision-and-agreement/exhibition-decision-and-agreement.component';
import { AuditHistoryTabComponent } from '../../../meeting/shared-meeting-component/audit-history-tab/audit-history-tab.component';
import { DecisionLogTabComponent } from '../../../meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { PillPaymentTabComponent } from '../../../meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { RequestsModificationAndRelatedRequestsTabComponent } from '../../../meeting/shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component';
import { SummitPreviewAttendanceComponent } from '../../shared/summit-preview-attendance/summit-preview-attendance.component';
import { SummitPreviewPlaceComponent } from "../../shared/summit-preview-place/summit-preview-place.component";
import { PreviewCivilDefenseComponent } from "../../../exhibition/shared/preview-civil-defense/preview-civil-defense.component";

@Component({
  selector: 'app-conference-request',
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
    CategoryAndTitleComponent,
    RequestInfoComponent,
    TranslatePipe,
    DateComponent,
    EventManagerComponent,
    SummitPreviewAttendanceComponent,
    AttachmentMultiFilePreviewComponent,
    ExhibitionDecisionAndAgreementComponent,
    ExhibitionDecisionAndAgreementComponent,
    DecisionLogTabComponent,
    PillPaymentTabComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    AuditHistoryTabComponent,
    SharedDecisionSectionComponent,
    SummitDataAndParticipantComponent,
    SummitPreviewPlaceComponent,
    PreviewCivilDefenseComponent,
    NgIf,
  ],
  templateUrl: './conference-request.component.html',
  styleUrl: './conference-request.component.scss',
})
export class ConferenceRequestComponent {
  //#region variables
  items: MenuItem[] | undefined;
  conference: Conference | undefined;
  attendance: any[] = [];
  regions: Lookup[] = [];
  userProfile: any;
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';
  //#endregion

  //#region injects
  dialog = inject(MatDialog);
  service = inject(ConferenceService);
  alertService = inject(AlertService);
  activatedRoute = inject(ActivatedRoute);
  lookupService = inject(RegionService);

  //#endregion
  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.conference = this.activatedRoute.snapshot.data['data'];
    this.attendance = [{}];
    this.getRegions();
    this.userProfile = this.conference?.creationUser;
  }

  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { ...this.conference, serviceTypeId: SERVICE_TYPE_ENUM.CONFERENCE },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onDateUpdated(
        result?.timeTo,
        result?.timeFrom,
        result?.issueDateGregorian,
        result?.issueDateHijri,
        result?.dueDateGregorian,
        result?.dueDateHijri
      );
    });
  }
  openEditNameModal(): void {
    const nameAr = this.conference?.nameAr ?? '';
    const nameEn = this.conference?.nameEn ?? '';
    const shortName = this.conference?.shortName ?? '';
    const dialogRef = this.dialog.open(EditNameModalComponent as any, {
      ...this.dialogSize,
      data: { nameAr, nameEn, shortName },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onEventNameUpdated(result?.nameAr, result?.nameEn, result?.shortName);
    });
  }

  openEditLocationModal(): void {
    const regions = this.regions;

    const dialogRef = this.dialog.open(EditLocationModalComponent as any, {
      ...this.dialogSize,
      data: {
        serviceData: this.conference,
        regions: this.regions,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onLocationUpdated(result);
    });
  }

  onEventNameUpdated(nameAr: string, nameEn: string, shortName: string) {
    if (this.conference) {
      this.conference.nameAr = nameAr;
      this.conference.nameEn = nameEn;
      this.conference.shortName = shortName;
      this.saveCommercial();
    }
  }

  onDateUpdated(
    timeTo: string,
    timeFrom: string,
    issueDateGregorian: Date,
    issueDateHijri: string,
    dueDateGregorian: Date,
    dueDateHijri: string
  ) {
    if (this.conference) {
      this.conference.timeTo = timeTo;
      this.conference.timeFrom = timeFrom;
      this.conference.issueDateGregorian = formatDateToISO(issueDateGregorian);
      this.conference.issueDateHijri = issueDateHijri;
      this.conference.dueDateGregorian = formatDateToISO(dueDateGregorian);
      this.conference.dueDateHijri = dueDateHijri;
      this.saveCommercial();
    }
  }

  onLocationUpdated(data: any) {
    if (this.conference) {
      this.conference = data?.data;
      this.saveCommercial();
    }
  }

  get serviceAttachments(): serviceAttachment[] {
    return this.conference?.serviceAttachments ?? [];
  }

  //#region private methods
  private saveCommercial() {
    this.service.updateConferenceInternal(this.conference!).subscribe({
      next: (res) => {
        this.afterSave();
      },
    });
  }

  private afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }

  //#endregion

  get requestInfo(): requestInfo {
    return {
      appNumber: this.conference?.applicationInbox?.applicationNumber ?? '—',
      serviceNameAr: this.conference?.applicationInbox.serviceNameAr ?? '—',
      serviceNameEn: this.conference?.applicationInbox.serviceNameEn ?? '—',
      userFullNameAr: this.conference?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.conference?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.conference?.statusNameAr ?? '—',
      statusNameEn: this.conference?.statusNameEn ?? '—',
      inboxCreationDate: this.conference?.applicationInbox.creationDate ?? '—',
      employeeNameAr: this.conference?.applicationInbox.employeeNameAr ?? '_',
      employeeNameEn: this.conference?.applicationInbox.employeeNameEn ?? '_',
      fkCompanyId: this.conference?.applicationInbox?.fkCompanyId,
      entityTypeId: this.conference?.applicationInbox?.entityTypeId,
      entityAr: this.conference?.entityNameAr ?? '_',
      entityEn: this.conference?.entityNameEn ?? '_',
      managerLicenceNameAr: this.conference?.applicationInbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.conference?.applicationInbox?.managerLicenceNameEn,
      generalManagerNameAr: this.conference?.applicationInbox?.generalManagerNameAr,
      generalManagerNameEn: this.conference?.applicationInbox?.generalManagerNameEn,
      statusId: this.conference?.applicationInbox?.fkStatusId,
      fkStatusId: this.conference?.applicationInbox?.fkStatusId,
      fkLinkedAccountId: this.conference?.applicationInbox?.fkLinkedAccountId,
      serviceId: this.conference?.applicationInbox?.fkServiceId,
      requestNumber: this.conference?.applicationInbox?.requestNumber ?? '—',
      licenseDocId: this.conference?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.conference?.applicationInbox?.licenseDocIdEn,
    };
  }

  getRegions() {
    return this.lookupService.getLookupTypeId(LOOKUP_TYPE_ENUM.REGION).subscribe({
      next: (res) => {
        this.regions = res;
      },
    });
  }
}
