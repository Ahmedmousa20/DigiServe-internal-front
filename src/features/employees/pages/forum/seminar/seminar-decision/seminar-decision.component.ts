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
import { DeclarationsAndApprovalsComponent } from '../../shared/declarations-and-approvals/declarations-and-approvals.component';
import { EventSupportingAttachmentsComponent } from '../../shared/event-supporting-attachments/event-supporting-attachments.component';
import { SpeakersDataComponent } from '../../shared/speakers-data/speakers-data.component';
import { HostVenueComponent } from '../../shared/host-venue/host-venue.component';
import { OwnerAndStaffComponent } from '../../shared/owner-and-staff/owner-and-staff.component';
import { EventScheduleComponent } from '../../shared/event-schedule/event-schedule.component';
import { AttendeesComponent } from '../../shared/attendees/attendees.component';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { serviceAttachment } from '@/models/services/workshops/new/WorkshopReadModel';
import { CommercialService } from '@/services/features/exhibition/commercial/commercial.service';
import { RegionService } from '@/services/lookups/region.service';
import { AlertService } from '@/services/shared/alert.service';
import { formatDateToISO } from '@/utils/general-helper';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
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
import { CommercialPreviewPlaceComponent } from '../../../exhibition/commercial/commercial-preview/commercial-preview-sections/commercial-preview-place/commercial-preview-place.component';
import { CommercialPreviewParticipantsDataComponent } from '../../../exhibition/commercial/commercial-preview/commercial-preview-sections/commercial-preview-participants-data/commercial-preview-participants-data.component';
import { ExhibitionDecisionAndAgreementComponent } from '../../../exhibition/shared/order-data-shared/exhibition-decision-and-agreement/exhibition-decision-and-agreement.component';
import { AttachmentMultiFilePreviewComponent } from '../../../../../../shared/file-upload/attachment-multi-file-preview/attachment-multi-file-preview.component';
import { LatestRequestDecisionsComponent } from '../../../exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { RequestsModificationAndRelatedRequestsTabComponent } from '../../../meeting/shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component';
import { PillPaymentTabComponent } from '../../../meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { AuditHistoryTabComponent } from '../../../meeting/shared-meeting-component/audit-history-tab/audit-history-tab.component';
import { DecisionLogTabComponent } from '../../../meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { SummitPreviewPlaceComponent } from '../../shared/summit-preview-place/summit-preview-place.component';
import { PreviewCivilDefenseComponent } from '../../../exhibition/shared/preview-civil-defense/preview-civil-defense.component';
import { Subject, takeUntil } from 'rxjs';
import { SeminarService } from '@/services/features/summit/seminar/seminar.service';
import { Seminar } from '@/models/features/summit/seminar/seminar';
import { AccompanyingDecisionTitleComponent } from '../../accompanying-commercial/accompanying-decision-sections/accompanying-decision-title/accompanying-decision-title.component';
import { SummitDataAndParticipantComponent } from '../../accompanying-commercial/accompanying-decision-sections/summit-data-and-participant/summit-data-and-participant.component';
import { CategoryAndTitleComponent } from '../../shared/category-and-title/category-and-title.component';
import { SeminarParticipantsComponent } from '../seminar-sections/seminar-participants/seminar-participants.component';

@Component({
  selector: 'app-commercial-forum-request',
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
    DeclarationsAndApprovalsComponent,
    EventSupportingAttachmentsComponent,
    SpeakersDataComponent,
    HostVenueComponent,
    OwnerAndStaffComponent,
    EventScheduleComponent,
    AttendeesComponent,
    AccompanyingDecisionTitleComponent,
    CommercialPreviewAttendanceComponent,
    DateComponent,
    EventManagerComponent,
    CommercialPreviewPlaceComponent,
    TranslatePipe,
    CommercialPreviewParticipantsDataComponent,
    ExhibitionDecisionAndAgreementComponent,
    AttachmentMultiFilePreviewComponent,
    LatestRequestDecisionsComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    PillPaymentTabComponent,
    AuditHistoryTabComponent,
    DecisionLogTabComponent,
    RequestInfoComponent,
    SummitDataAndParticipantComponent,
    SharedDecisionSectionComponent,
    SummitPreviewPlaceComponent,
    PreviewCivilDefenseComponent,
    NgIf,
    CategoryAndTitleComponent,
    SeminarParticipantsComponent,
  ],
  templateUrl: './seminar-decision.component.html',
  styleUrl: './seminar-decision.component.scss',
})
export class SeminarRequestComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  //#region injects
  dialog = inject(MatDialog);
  service = inject(SeminarService);
  alertService = inject(AlertService);
  activatedRoute = inject(ActivatedRoute);
  lookupService = inject(RegionService);
  translateService = inject(TranslateService);
  private destroy$ = new Subject<void>();

  //#endregion

  //#region variables
  items: MenuItem[] | undefined;
  seminar: Seminar | undefined;
  attendance: any[] = [];
  regions: Lookup[] = [];
  userProfile: any;
  //#endregion
  ngOnInit() {
    this.seminar = this.activatedRoute.snapshot.data['data'];
    console.log(this.seminar);
    this.attendance = [{}];
    this.initBreadcrumb();
    this.translateService.onLangChange.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.initBreadcrumb();
    });
    this.getRegions();
    this.userProfile = this.seminar?.creationUser;
  }
  private initBreadcrumb() {
    this.items = [
      { label: this.translateService.instant('REQUEST_DEATAILS.REQUEST_DETAILS_TITLE') },
    ];
  }

  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { ...this.seminar, serviceTypeId: SERVICE_TYPE_ENUM.SEMINAR },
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
    const nameAr = this.seminar?.nameAr ?? '';
    const nameEn = this.seminar?.nameEn ?? '';
    const shortName = this.seminar?.shortName ?? '';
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
        serviceData: this.seminar,
        regions: this.regions,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onLocationUpdated(result);
    });
  }

  onEventNameUpdated(nameAr: string, nameEn: string, shortName: string) {
    if (this.seminar) {
      this.seminar.nameAr = nameAr;
      this.seminar.nameEn = nameEn;
      this.seminar.shortName = shortName;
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
    if (this.seminar) {
      this.seminar.timeTo = timeTo;
      this.seminar.timeFrom = timeFrom;
      this.seminar.issueDateGregorian = formatDateToISO(issueDateGregorian);
      this.seminar.issueDateHijri = issueDateHijri;
      this.seminar.dueDateGregorian = formatDateToISO(dueDateGregorian);
      this.seminar.dueDateHijri = dueDateHijri;
      this.saveCommercial();
    }
  }

  onLocationUpdated(data: any) {
    if (this.seminar) {
      this.seminar = data?.data;
      this.saveCommercial();
    }
  }

  get serviceAttachments(): serviceAttachment[] {
    return this.seminar?.serviceAttachments ?? [];
  }

  //#region private methods
  private saveCommercial() {
    this.service.updateSeminarInternal(this.seminar!).subscribe({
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
      appNumber: this.seminar?.applicationInbox?.applicationNumber ?? '—',
      serviceNameAr: this.seminar?.applicationInbox.serviceNameAr ?? '—',
      serviceNameEn: this.seminar?.applicationInbox.serviceNameEn ?? '—',
      userFullNameAr: this.seminar?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.seminar?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.seminar?.statusNameAr ?? '—',
      statusNameEn: this.seminar?.statusNameEn ?? '—',
      inboxCreationDate: this.seminar?.applicationInbox.creationDate ?? '—',
      employeeNameAr: this.seminar?.applicationInbox.employeeNameAr ?? '_',
      employeeNameEn: this.seminar?.applicationInbox.employeeNameEn ?? '_',
      fkCompanyId: this.seminar?.applicationInbox?.fkCompanyId,
      entityTypeId: this.seminar?.applicationInbox?.entityTypeId,
      entityAr: this.seminar?.entityNameAr ?? '_',
      entityEn: this.seminar?.entityNameEn ?? '_',
      managerLicenceNameAr: this.seminar?.applicationInbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.seminar?.applicationInbox?.managerLicenceNameEn,
      generalManagerNameAr: this.seminar?.applicationInbox?.generalManagerNameAr,
      generalManagerNameEn: this.seminar?.applicationInbox?.generalManagerNameEn,
      statusId: this.seminar?.applicationInbox?.fkStatusId,
      fkStatusId: this.seminar?.applicationInbox?.fkStatusId,
      fkLinkedAccountId: this.seminar?.applicationInbox?.fkLinkedAccountId,
      serviceId: this.seminar?.applicationInbox?.fkServiceId,
      requestNumber: this.seminar?.applicationInbox?.requestNumber ?? '—',
      licenseDocId: this.seminar?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.seminar?.applicationInbox?.licenseDocIdEn,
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
