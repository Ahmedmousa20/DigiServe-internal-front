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
import { EditDateModalComponent } from '../modals/edit-date-modal/edit-date-modal.component';
import { Consumptive } from '@/models/features/exhibition/consumptive/consumptive';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { ActivatedRoute } from '@angular/router';
import { ConsumptiveService } from '@/services/features/exhibition/consumptive/consumptive.service';
import { AlertService } from '@/services/shared/alert.service';
import { RegionService } from '@/services/lookups/region.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { formatDateToISO } from '@/utils/general-helper';
import { serviceAttachment } from '@/models/services/workshops/new/WorkshopReadModel';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { EditEventDateComponent } from '../../../introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { ConsumptivePreviewAttendanceComponent } from '../consumptive-preview-sections/consumptive-preview-attendance/consumptive-preview-attendance.component';
import { ConsumptivePreviewTitleComponent } from '../consumptive-preview-sections/consumptive-preview-title/consumptive-preview-title.component';
import { ConsumptivePreviewDateComponent } from '../consumptive-preview-sections/consumptive-preview-date/consumptive-preview-date.component';
import { EventManagerComponent } from '../../../shared/order-data-shared/event-manager/event-manager.component';
import { CommercialPreviewPlaceComponent } from '../../../commercial/commercial-preview/commercial-preview-sections/commercial-preview-place/commercial-preview-place.component';
import { EditLocationModalComponent } from '../../../introductory/introductory-preview/modals/edit-location-modal/edit-location-modal.component';
import { CommercialPreviewParticipantsDataComponent } from '../../../commercial/commercial-preview/commercial-preview-sections/commercial-preview-participants-data/commercial-preview-participants-data.component';
import { ConsumptivePreviewParticipantsDataComponent } from '../consumptive-preview-sections/consumptive-preview-participants-data/consumptive-preview-participants-data.component';
import { AttachmentMultiFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-multi-file-preview/attachment-multi-file-preview.component';
import { ExhibitionDecisionAndAgreementComponent } from '../../../shared/order-data-shared/exhibition-decision-and-agreement/exhibition-decision-and-agreement.component';
import { LatestRequestDecisionsComponent } from '../../../shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { EditNameModalComponent } from '../../../commercial/commercial-preview/modals/edit-name-modal/edit-name-modal.component';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { TableEmptyStateComponent } from '../../../../../../../shared/empty-state/table-empty-state/table-empty-state.component';
import { PreviewCivilDefenseComponent } from "../../../shared/preview-civil-defense/preview-civil-defense.component";
import { CommonModule } from '@angular/common';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { SystemSettingHelperService } from '@/resolvers/settings/system-setting-helper.service';
@Component({
  selector: 'app-cosumptive-request-decision',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    Textarea,
    TabsModule,
    TranslatePipe,
    DecisionAndAgreementComponent,
    DecisionLogTabComponent,
    PillPaymentTabComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    AuditHistoryTabComponent,
    RequestInfoComponent,
    TakeDecisionComponent,
    ConsumptivePreviewAttendanceComponent,
    ConsumptivePreviewTitleComponent,
    ConsumptivePreviewDateComponent,
    EventManagerComponent,
    CommercialPreviewPlaceComponent,
    CommercialPreviewParticipantsDataComponent,
    ConsumptivePreviewParticipantsDataComponent,
    AttachmentMultiFilePreviewComponent,
    ExhibitionDecisionAndAgreementComponent,
    LatestRequestDecisionsComponent,
    SharedDecisionSectionComponent,
    AttachmentOneFilePreviewComponent,
    TableEmptyStateComponent,
    PreviewCivilDefenseComponent,
    CommonModule,
  ],
  templateUrl: './consumptive-request-decision.component.html',
  styleUrl: './consumptive-request-decision.component.scss',
})
export class CosumptiveRequestDecisionComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  //#region injects
  dialog = inject(MatDialog);
  service = inject(ConsumptiveService);
  alertService = inject(AlertService);
  activatedRoute = inject(ActivatedRoute);
  lookupService = inject(RegionService);
  translateService = inject(TranslateService);
  systemSettingHelperService = inject(SystemSettingHelperService);

  //#endregion

  //#region variables
  items: MenuItem[] | undefined;
  consumptiveData: Consumptive | undefined;
  consumptiveSettings: SystemSetting[] = [];
  attendance: any[] = [];
  regions: Lookup[] = [];
  userProfile: any;
  //#endregion
  ngOnInit() {
    const resolvedData = this.activatedRoute.snapshot.data['list'];
    this.consumptiveData = resolvedData?.consumptiveData;
    this.consumptiveSettings = this.systemSettingHelperService.getSystemSettingsResolverData(
      this.activatedRoute
    );
    console.log(this.consumptiveData);
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
    this.userProfile = this.consumptiveData?.creationUser;
    this.getRegions();
  }

  // changeNameDialog(): void {
  //   const dialogRef = this.dialog.open(EditNameModalComponent as any, this.dialogSize);
  //   dialogRef.afterClosed().subscribe();
  // }

  changeDateDialog(): void {
    const dialogRef = this.dialog.open(EditDateModalComponent as any, {
      ...this.dialogSize,
      data: {
        ...this.consumptiveData,
        consumptiveSettings: this.consumptiveSettings,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result || !this.consumptiveData) return;

      this.consumptiveData.isEventHeldOnSeparateDays = result.isEventHeldOnSeparateDays;
      this.consumptiveData.timeFrom = result.timeFrom;
      this.consumptiveData.timeTo = result.timeTo;
      this.consumptiveData.totalDays = result.totalDays;

      if (result.isEventHeldOnSeparateDays) {
        this.consumptiveData.consumptiveDates = result.consumptiveDates ?? [];
        this.consumptiveData.issueDateGregorian = null as any;
        this.consumptiveData.issueDateHijri = null as any;
        this.consumptiveData.dueDateGregorian = null as any;
        this.consumptiveData.dueDateHijri = null as any;
      } else {
        this.consumptiveData.issueDateGregorian = result.issueDateGregorian;
        this.consumptiveData.issueDateHijri = result.issueDateHijri;
        this.consumptiveData.dueDateGregorian = result.dueDateGregorian;
        this.consumptiveData.dueDateHijri = result.dueDateHijri;
        this.consumptiveData.consumptiveDates = [];
      }

      this.saveconsumptive();
    });
  }

  openEditNameModal(): void {
    const arName = this.consumptiveData?.nameAr ?? '';
    const enName = this.consumptiveData?.nameEn ?? '';
    const shortName = this.consumptiveData?.shortName ?? '';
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
    const dialogRef = this.dialog.open(EditLocationModalComponent as any, {
      ...this.dialogSize,
      data: {
        serviceData: this.consumptiveData,
        regions: this.regions,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onLocationUpdated(result);
    });
  }

  onEventNameUpdated(arName: string, enName: string, shortName: string) {
    if (this.consumptiveData) {
      this.consumptiveData.nameAr = arName;
      this.consumptiveData.nameEn = enName;
      this.consumptiveData.shortName = shortName;
      this.saveconsumptive();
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
    if (this.consumptiveData) {
      this.consumptiveData.timeTo = timeTo;
      this.consumptiveData.timeFrom = timeFrom;
      this.consumptiveData.issueDateGregorian = formatDateToISO(issueDateGregorian);
      this.consumptiveData.issueDateHijri = issueDateHijri;
      this.consumptiveData.dueDateGregorian = formatDateToISO(dueDateGregorian);
      this.consumptiveData.dueDateHijri = dueDateHijri;
      this.saveconsumptive();
    }
  }

  onLocationUpdated(data: any) {
    if (this.consumptiveData) {
      this.consumptiveData = data?.data;
      this.saveconsumptive();
    }
  }

  get serviceAttachments(): serviceAttachment[] {
    return this.consumptiveData?.serviceAttachments ?? [];
  }

  //#region private methods
  private saveconsumptive() {
    this.service.updateConsumptiveInternal(this.consumptiveData!).subscribe({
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

  getRegions() {
    return this.lookupService.getLookupTypeId(LOOKUP_TYPE_ENUM.REGION).subscribe({
      next: (res) => {
        this.regions = res;
      },
    });
  }

  get requestInfo(): requestInfo {
    return {
      appNumber: this.consumptiveData?.applicationInbox?.applicationNumber ?? '—',
      serviceNameAr: this.consumptiveData?.applicationInbox.serviceNameAr ?? '—',
      serviceNameEn: this.consumptiveData?.applicationInbox.serviceNameEn ?? '—',
      userFullNameAr: this.consumptiveData?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.consumptiveData?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.consumptiveData?.statusNameAr ?? '—',
      statusNameEn: this.consumptiveData?.statusNameEn ?? '—',
      inboxCreationDate: this.consumptiveData?.applicationInbox.creationDate ?? '—',
      employeeNameAr: this.consumptiveData?.applicationInbox.employeeNameAr ?? '_',
      employeeNameEn: this.consumptiveData?.applicationInbox.employeeNameEn ?? '_',
      fkCompanyId: this.consumptiveData?.applicationInbox?.fkCompanyId,
      entityTypeId: this.consumptiveData?.applicationInbox?.entityTypeId,
      entityAr: this.consumptiveData?.entityNameAr ?? '_',
      entityEn: this.consumptiveData?.entityNameEn ?? '_',
      managerLicenceNameAr: this.consumptiveData?.applicationInbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.consumptiveData?.applicationInbox?.managerLicenceNameEn,
      generalManagerNameAr: this.consumptiveData?.applicationInbox?.generalManagerNameAr,
      generalManagerNameEn: this.consumptiveData?.applicationInbox?.generalManagerNameEn,
      statusId: this.consumptiveData?.applicationInbox?.fkStatusId,
      fkLinkedAccountId: this.consumptiveData?.applicationInbox?.fkLinkedAccountId,
      serviceId: this.consumptiveData?.applicationInbox?.fkServiceId,
      requestNumber: this.consumptiveData?.applicationInbox?.requestNumber,
      licenseDocId: this.consumptiveData?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.consumptiveData?.applicationInbox?.licenseDocIdEn,
    };
  }
}
