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
import { CategoryAndTitleComponent } from '../../shared/category-and-title/category-and-title.component';
import { ForumService } from '@/services/features/summit/forum/forum.service';
import { RegionService } from '@/services/lookups/region.service';
import { AlertService } from '@/services/shared/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { Forum } from '@/models/features/summit/forum/forum';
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
import { ForumParticipantsComponent } from '../forum-sections/forum-participants/forum-participants.component';
import { SummitPreviewAttendanceComponent } from '../../shared/summit-preview-attendance/summit-preview-attendance.component';
import { SummitPreviewPlaceComponent } from "../../shared/summit-preview-place/summit-preview-place.component";
import { PreviewCivilDefenseComponent } from "../../../exhibition/shared/preview-civil-defense/preview-civil-defense.component";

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
    ForumParticipantsComponent,
    CategoryAndTitleComponent,
    RequestInfoComponent,
    TranslatePipe,
    DateComponent,
    EventManagerComponent,
    AttachmentMultiFilePreviewComponent,
    ExhibitionDecisionAndAgreementComponent,
    ExhibitionDecisionAndAgreementComponent,
    DecisionLogTabComponent,
    PillPaymentTabComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    AuditHistoryTabComponent,
    SharedDecisionSectionComponent,
    SummitDataAndParticipantComponent,
    SummitPreviewAttendanceComponent,
    SummitPreviewPlaceComponent,
    PreviewCivilDefenseComponent,
    NgIf,
  ],
  templateUrl: './forum-request.component.html',
  styleUrl: './forum-request.component.scss',
})
export class ForumRequestComponent {
  //#region variables
  items: MenuItem[] | undefined;
  forum: Forum | undefined;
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
  service = inject(ForumService);
  alertService = inject(AlertService);
  activatedRoute = inject(ActivatedRoute);
  lookupService = inject(RegionService);

  //#endregion
  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.forum = this.activatedRoute.snapshot.data['data'];
    console.log(this.forum);
    this.attendance = [{}];
    this.getRegions();
    this.userProfile = this.forum?.creationUser;
  }

  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { ...this.forum, serviceTypeId: SERVICE_TYPE_ENUM.FORUM },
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
    const nameAr = this.forum?.nameAr ?? '';
    const nameEn = this.forum?.nameEn ?? '';
    const shortName = this.forum?.shortName ?? '';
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
        serviceData: this.forum,
        regions: this.regions,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onLocationUpdated(result);
    });
  }

  onEventNameUpdated(nameAr: string, nameEn: string, shortName: string) {
    if (this.forum) {
      this.forum.nameAr = nameAr;
      this.forum.nameEn = nameEn;
      this.forum.shortName = shortName;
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
    if (this.forum) {
      this.forum.timeTo = timeTo;
      this.forum.timeFrom = timeFrom;
      this.forum.issueDateGregorian = formatDateToISO(issueDateGregorian);
      this.forum.issueDateHijri = issueDateHijri;
      this.forum.dueDateGregorian = formatDateToISO(dueDateGregorian);
      this.forum.dueDateHijri = dueDateHijri;
      this.saveCommercial();
    }
  }

  onLocationUpdated(data: any) {
    if (this.forum) {
      this.forum = data?.data;
      this.saveCommercial();
    }
  }

  get serviceAttachments(): serviceAttachment[] {
    return this.forum?.serviceAttachments ?? [];
  }

  //#region private methods
  private saveCommercial() {
    this.service.updateForumInternal(this.forum!).subscribe({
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
      appNumber: this.forum?.applicationInbox?.applicationNumber ?? '—',
      serviceNameAr: this.forum?.applicationInbox.serviceNameAr ?? '—',
      serviceNameEn: this.forum?.applicationInbox.serviceNameEn ?? '—',
      userFullNameAr: this.forum?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.forum?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.forum?.statusNameAr ?? '—',
      statusNameEn: this.forum?.statusNameEn ?? '—',
      inboxCreationDate: this.forum?.applicationInbox.creationDate ?? '—',
      employeeNameAr: this.forum?.applicationInbox.employeeNameAr ?? '_',
      employeeNameEn: this.forum?.applicationInbox.employeeNameEn ?? '_',
      fkCompanyId: this.forum?.applicationInbox?.fkCompanyId,
      entityTypeId: this.forum?.applicationInbox?.entityTypeId,
      entityAr: this.forum?.entityNameAr ?? '_',
      entityEn: this.forum?.entityNameEn ?? '_',
      managerLicenceNameAr: this.forum?.applicationInbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.forum?.applicationInbox?.managerLicenceNameEn,
      generalManagerNameAr: this.forum?.applicationInbox?.generalManagerNameAr,
      generalManagerNameEn: this.forum?.applicationInbox?.generalManagerNameEn,
      statusId: this.forum?.applicationInbox?.fkStatusId,
      fkStatusId: this.forum?.applicationInbox?.fkStatusId,
      fkLinkedAccountId: this.forum?.applicationInbox?.fkLinkedAccountId,
      serviceId: this.forum?.applicationInbox?.fkServiceId,
      requestNumber: this.forum?.applicationInbox?.requestNumber ?? '—',
      licenseDocId: this.forum?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.forum?.applicationInbox?.licenseDocIdEn,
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
