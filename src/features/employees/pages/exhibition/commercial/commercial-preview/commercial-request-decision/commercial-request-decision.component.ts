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
import {
  requestInfo,
  RequestInfoComponent,
} from '@/features/employees/pages/meeting/shared-meeting-component/request-info/request-info.component';
import { TakeDecisionComponent } from '@/features/employees/pages/meeting/shared-meeting-component/take-decision/take-decision.component';
import { EditNameModalComponent } from '../modals/edit-name-modal/edit-name-modal.component';
import { EditDateModalComponent } from '../modals/edit-date-modal/edit-date-modal.component';
import { formatDateToISO } from '@/utils/general-helper';
import { CommercialService } from '@/services/features/exhibition/commercial/commercial.service';
import { AlertService } from '@/services/shared/alert.service';
import { ActivatedRoute } from '@angular/router';
import { RegionService } from '@/services/lookups/region.service';
import { TranslatePipe } from '@ngx-translate/core';
import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { serviceAttachment } from '@/models/services/workshops/new/WorkshopReadModel';
import { EditLocationModalComponent } from '../../../introductory/introductory-preview/modals/edit-location-modal/edit-location-modal.component';
import { EditEventNameComponent } from '../../../introductory/introductory-preview/modals/edit-event-name/edit-event-name.component';
import { EditEventDateComponent } from '../../../introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { CommercialPreviewAttendanceComponent } from '../commercial-preview-sections/commercial-preview-attendance/commercial-preview-attendance.component';
import { DateComponent } from '../../../shared/order-data-shared/date/date.component';
import { EventManagerComponent } from '../../../shared/order-data-shared/event-manager/event-manager.component';
import { CommercialPreviewPlaceComponent } from '../commercial-preview-sections/commercial-preview-place/commercial-preview-place.component';
import { SupportingMaterialsEventComponent } from '@/features/employees/pages/meeting/shared-meeting-component/order-data-shared-components/supporting-materials-event/supporting-materials-event.component';
import { CommercialPreviewClassificationAndTitleComponent } from '../commercial-preview-sections/commercial-preview-classification-and-title/commercial-preview-title.component';
import { CommercialPreviewParticipantsDataComponent } from '../commercial-preview-sections/commercial-preview-participants-data/commercial-preview-participants-data.component';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { ExhibitionDecisionAndAgreementComponent } from '../../../shared/order-data-shared/exhibition-decision-and-agreement/exhibition-decision-and-agreement.component';
import { LatestRequestDecisionsComponent } from '../../../shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { AttachmentMultiFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-multi-file-preview/attachment-multi-file-preview.component';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { TableEmptyStateComponent } from '../../../../../../../shared/empty-state/table-empty-state/table-empty-state.component';
import { PreviewCivilDefenseComponent } from "../../../shared/preview-civil-defense/preview-civil-defense.component";
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-commercial-request-decision',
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
    CommercialPreviewAttendanceComponent,
    DateComponent,
    EventManagerComponent,
    CommercialPreviewPlaceComponent,
    TranslatePipe,
    SupportingMaterialsEventComponent,
    CommercialPreviewClassificationAndTitleComponent,
    CommercialPreviewParticipantsDataComponent,
    SharedDecisionSectionComponent,
    ExhibitionDecisionAndAgreementComponent,
    LatestRequestDecisionsComponent,
    AttachmentMultiFilePreviewComponent,
    AttachmentOneFilePreviewComponent,
    TableEmptyStateComponent,
    PreviewCivilDefenseComponent,
    CommonModule,
  ],
  templateUrl: './commercial-request-decision.component.html',
  styleUrl: './commercial-request-decision.component.scss',
})
export class CommercialRequestDecisionComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  //#region injects
  dialog = inject(MatDialog);
  service = inject(CommercialService);
  alertService = inject(AlertService);
  activatedRoute = inject(ActivatedRoute);
  lookupService = inject(RegionService);

  //#endregion

  //#region variables
  items: MenuItem[] | undefined;
  commercialData: Commercial | undefined;
  attendance: any[] = [];
  regions: Lookup[] = [];
  userProfile: any;
  //#endregion
  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.commercialData = this.activatedRoute.snapshot.data['list'];
    console.log(this.commercialData);
    this.attendance = [{}];
    this.getRegions();
    this.userProfile = this.commercialData?.creationUser;
  }
  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { ...this.commercialData, serviceTypeId: SERVICE_TYPE_ENUM.COMMERCIAL },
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
    const arName = this.commercialData?.nameAr ?? '';
    const enName = this.commercialData?.nameEn ?? '';
    const shortName = this.commercialData?.shortName ?? '';
    const dialogRef = this.dialog.open(EditNameModalComponent as any, {
      ...this.dialogSize,
      data: { arName, enName, shortName },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onEventNameUpdated(result?.arName, result?.enName, result?.shortName);
    });
  }

  openEditLocationModal(): void {
    const regions = this.regions;

    const dialogRef = this.dialog.open(EditLocationModalComponent as any, {
      ...this.dialogSize,
      data: {
        serviceData: this.commercialData,
        regions: this.regions,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onLocationUpdated(result);
    });
  }

  onEventNameUpdated(arName: string, enName: string, shortName: string) {
    if (this.commercialData) {
      this.commercialData.nameAr = arName;
      this.commercialData.nameEn = enName;
      this.commercialData.shortName = shortName;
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
    if (this.commercialData) {
      this.commercialData.timeTo = timeTo;
      this.commercialData.timeFrom = timeFrom;
      this.commercialData.issueDateGregorian = formatDateToISO(issueDateGregorian);
      this.commercialData.issueDateHijri = issueDateHijri;
      this.commercialData.dueDateGregorian = formatDateToISO(dueDateGregorian);
      this.commercialData.dueDateHijri = dueDateHijri;
      this.saveCommercial();
    }
  }

  onLocationUpdated(data: any) {
    if (this.commercialData) {
      this.commercialData = data?.data;
      this.saveCommercial();
    }
  }

  get serviceAttachments(): serviceAttachment[] {
    return this.commercialData?.serviceAttachments ?? [];
  }

  //#region private methods
  private saveCommercial() {
    this.service.updateCommercialInternal(this.commercialData!).subscribe({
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
      appNumber: this.commercialData?.applicationInbox?.applicationNumber ?? '—',
      serviceNameAr: this.commercialData?.applicationInbox.serviceNameAr ?? '—',
      serviceNameEn: this.commercialData?.applicationInbox.serviceNameEn ?? '—',
      userFullNameAr: this.commercialData?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.commercialData?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.commercialData?.statusNameAr ?? '—',
      statusNameEn: this.commercialData?.statusNameEn ?? '—',
      inboxCreationDate: this.commercialData?.applicationInbox.creationDate ?? '—',
      employeeNameAr: this.commercialData?.applicationInbox.employeeNameAr ?? '_',
      employeeNameEn: this.commercialData?.applicationInbox.employeeNameEn ?? '_',
      fkCompanyId: this.commercialData?.applicationInbox?.fkCompanyId,
      entityTypeId: this.commercialData?.applicationInbox?.entityTypeId,
      entityAr: this.commercialData?.entityNameAr ?? '_',
      entityEn: this.commercialData?.entityNameEn ?? '_',
      managerLicenceNameAr: this.commercialData?.applicationInbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.commercialData?.applicationInbox?.managerLicenceNameEn,
      generalManagerNameAr: this.commercialData?.applicationInbox?.generalManagerNameAr,
      generalManagerNameEn: this.commercialData?.applicationInbox?.generalManagerNameEn,
      statusId: this.commercialData?.applicationInbox?.fkStatusId,
      fkLinkedAccountId: this.commercialData?.applicationInbox?.fkLinkedAccountId,
      serviceId: this.commercialData?.applicationInbox?.fkServiceId,
      requestNumber: this.commercialData?.applicationInbox?.requestNumber,
      fkStatusId: this.commercialData?.applicationInbox?.fkStatusId,
      licenseDocId: this.commercialData?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.commercialData?.applicationInbox?.licenseDocIdEn,
    };
  }

  getRegions() {
    return this.lookupService.getLookupTypeId(LOOKUP_TYPE_ENUM.REGION).subscribe({
      next: (res) => {
        this.regions = res;
      },
    });
  }

  // changeDateDialog(): void {
  //   const dialogRef = this.dialog.open(EditDateModalComponent as any, this.dialogSize);
  //   dialogRef.afterClosed().subscribe();
  // }
  // changeNameDialog(): void {
  //   const dialogRef = this.dialog.open(EditNameModalComponent as any, this.dialogSize);
  //   dialogRef.afterClosed().subscribe();
  // }
}
