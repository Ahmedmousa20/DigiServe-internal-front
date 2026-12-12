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
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { serviceAttachment } from '@/models/services/workshops/new/WorkshopReadModel';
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
import { AccompanyingDecisionTitleComponent } from '../../accompanying-commercial/accompanying-decision-sections/accompanying-decision-title/accompanying-decision-title.component';
import { SummitDataAndParticipantComponent } from '../../accompanying-commercial/accompanying-decision-sections/summit-data-and-participant/summit-data-and-participant.component';
import { AccompanyingConsumptive } from '@/models/features/summit/accompanying-consumptive/accompanying-consumptive';
import { AccompanyingConsumptiveService } from '@/services/features/summit/accompanying-consumptive/accompanying-consumptive.service';
import { Subject, takeUntil } from 'rxjs';
import { ConsumptivePreviewTitleComponent } from '../../../exhibition/consumptive/consumptive-preview/consumptive-preview-sections/consumptive-preview-title/consumptive-preview-title.component';
import { AccompanyingConsumptiveDecisionTitleComponent } from '../decision-sections/accompanying-decision-title/accompanying-consumptive-decision-title.component';

@Component({
  selector: 'app-consumptive-forum-request',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    Textarea,
    TabsModule,
    DatePickerModule,
    InputTextModule,
    SpeakersDataComponent,
    CommercialPreviewAttendanceComponent,
    DateComponent,
    EventManagerComponent,
    TranslatePipe,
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
    AccompanyingConsumptiveDecisionTitleComponent,
  ],
  templateUrl: './accompanying-consumptive-decision.component.html',
  styleUrl: './accompanying-consumptive-decision.component.scss',
})
export class AccompanyingConsumptiveRequestComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  //#region injects
  dialog = inject(MatDialog);
  service = inject(AccompanyingConsumptiveService);
  alertService = inject(AlertService);
  activatedRoute = inject(ActivatedRoute);
  lookupService = inject(RegionService);
  translateService = inject(TranslateService);
  private destroy$ = new Subject<void>();

  //#endregion

  //#region variables
  items: MenuItem[] | undefined;
  accompanyingConsumptive: AccompanyingConsumptive | undefined;
  attendance: any[] = [];
  regions: Lookup[] = [];
  userProfile: any;
  //#endregion
  ngOnInit() {
    this.accompanyingConsumptive = this.activatedRoute.snapshot.data['data'];
    console.log(this.accompanyingConsumptive);
    this.initBreadcrumb();
    this.translateService.onLangChange.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.initBreadcrumb();
    });
    this.getRegions();
    this.userProfile = this.accompanyingConsumptive?.creationUser;
  }

  private initBreadcrumb() {
    this.items = [
      { label: this.translateService.instant('REQUEST_DEATAILS.REQUEST_DETAILS_TITLE') },
    ];
  }
  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { ...this.accompanyingConsumptive, serviceTypeId: SERVICE_TYPE_ENUM.ACCOMPANYING_CONSUMPTIVE },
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
    const nameAr = this.accompanyingConsumptive?.nameAr ?? '';
    const nameEn = this.accompanyingConsumptive?.nameEn ?? '';
    const shortName = this.accompanyingConsumptive?.shortName ?? '';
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
        serviceData: this.accompanyingConsumptive,
        regions: this.regions,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onLocationUpdated(result);
    });
  }

  onEventNameUpdated(nameAr: string, nameEn: string, shortName: string) {
    if (this.accompanyingConsumptive) {
      this.accompanyingConsumptive.nameAr = nameAr;
      this.accompanyingConsumptive.nameEn = nameEn;
      this.accompanyingConsumptive.shortName = shortName;
      this.saveConsumptive();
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
    if (this.accompanyingConsumptive) {
      this.accompanyingConsumptive.timeTo = timeTo;
      this.accompanyingConsumptive.timeFrom = timeFrom;
      this.accompanyingConsumptive.issueDateGregorian = formatDateToISO(issueDateGregorian);
      this.accompanyingConsumptive.issueDateHijri = issueDateHijri;
      this.accompanyingConsumptive.dueDateGregorian = formatDateToISO(dueDateGregorian);
      this.accompanyingConsumptive.dueDateHijri = dueDateHijri;
      this.saveConsumptive();
    }
  }

  onLocationUpdated(data: any) {
    if (this.accompanyingConsumptive) {
      this.accompanyingConsumptive = data?.data;
      this.saveConsumptive();
    }
  }

  get serviceAttachments(): serviceAttachment[] {
    return this.accompanyingConsumptive?.serviceAttachments ?? [];
  }

  //#region private methods
  private saveConsumptive() {
    this.service.updateAccompanyingConsumptiveInternal(this.accompanyingConsumptive!).subscribe({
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
      appNumber: this.accompanyingConsumptive?.applicationInbox?.applicationNumber ?? '—',
      serviceNameAr: this.accompanyingConsumptive?.applicationInbox.serviceNameAr ?? '—',
      serviceNameEn: this.accompanyingConsumptive?.applicationInbox.serviceNameEn ?? '—',
      userFullNameAr: this.accompanyingConsumptive?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.accompanyingConsumptive?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.accompanyingConsumptive?.statusNameAr ?? '—',
      statusNameEn: this.accompanyingConsumptive?.statusNameEn ?? '—',
      inboxCreationDate: this.accompanyingConsumptive?.applicationInbox.creationDate ?? '—',
      employeeNameAr: this.accompanyingConsumptive?.applicationInbox.employeeNameAr ?? '_',
      employeeNameEn: this.accompanyingConsumptive?.applicationInbox.employeeNameEn ?? '_',
      fkCompanyId: this.accompanyingConsumptive?.applicationInbox?.fkCompanyId,
      entityTypeId: this.accompanyingConsumptive?.applicationInbox?.entityTypeId,
      entityAr: this.accompanyingConsumptive?.entityNameAr ?? '_',
      entityEn: this.accompanyingConsumptive?.employeeNameEn ?? '_',
      managerLicenceNameAr: this.accompanyingConsumptive?.applicationInbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.accompanyingConsumptive?.applicationInbox?.managerLicenceNameEn,
      generalManagerNameAr: this.accompanyingConsumptive?.applicationInbox?.generalManagerNameAr,
      generalManagerNameEn: this.accompanyingConsumptive?.applicationInbox?.generalManagerNameEn,
      statusId: this.accompanyingConsumptive?.applicationInbox?.fkStatusId,
      fkStatusId: this.accompanyingConsumptive?.applicationInbox?.fkStatusId,
      fkLinkedAccountId: this.accompanyingConsumptive?.applicationInbox?.fkLinkedAccountId,
      serviceId: this.accompanyingConsumptive?.applicationInbox?.fkServiceId,
      requestNumber: this.accompanyingConsumptive?.applicationInbox?.requestNumber,
      licenseDocId: this.accompanyingConsumptive?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.accompanyingConsumptive?.applicationInbox?.licenseDocIdEn,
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
