import { serviceAttachment } from '../../../../../../../shared/models/services/workshops/new/WorkshopReadModel';
import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { CommonModule } from '@angular/common';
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
import {
  requestInfo,
  RequestInfoComponent,
} from '@/features/employees/pages/meeting/shared-meeting-component/request-info/request-info.component';
import { DecisionAndAgreementComponent } from '@/features/employees/pages/meeting/shared-meeting-component/decision-and-agreement/decision-and-agreement.component';
import { EditLocationModalComponent } from '../modals/edit-location-modal/edit-location-modal.component';
import { EditEventNameComponent } from '../modals/edit-event-name/edit-event-name.component';
import { EditEventDateComponent } from '../modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { Informative } from '@/models/features/exhibition/informative/informative';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { BasicDataComponent } from '../../../shared/order-data-shared/basic-data/basic-data.component';
import { DateComponent } from '../../../shared/order-data-shared/date/date.component';
import { AttendanceComponent } from '../../../shared/order-data-shared/attendance/attendance.component';
import { EventManagerComponent } from '../../../shared/order-data-shared/event-manager/event-manager.component';
import { PlaceComponent } from '../../../shared/order-data-shared/place/place.component';
import { InformativeService } from '@/services/features/exhibition/informative/informative.service';
import { AlertService } from '@/services/shared/alert.service';
import { formatDateToISO } from '@/utils/general-helper';
import { SupportingMaterialsEventComponent } from '@/features/employees/pages/meeting/shared-meeting-component/order-data-shared-components/supporting-materials-event/supporting-materials-event.component';
import { RegionService } from '@/services/lookups/region.service';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { CookieService } from '@/services/shared/cookie.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { ExhibitionDecisionAndAgreementComponent } from '../../../shared/order-data-shared/exhibition-decision-and-agreement/exhibition-decision-and-agreement.component';
import { LatestRequestDecisionsComponent } from '../../../shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { AttachmentMultiFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-multi-file-preview/attachment-multi-file-preview.component';
import { app } from '../../../../../../../../server';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { TableEmptyStateComponent } from '../../../../../../../shared/empty-state/table-empty-state/table-empty-state.component';
import { PreviewCivilDefenseComponent } from "../../../shared/preview-civil-defense/preview-civil-defense.component";

@Component({
  selector: 'app-introductory-decision',
  imports: [
    CommonModule,
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    AuditHistoryTabComponent,
    RequestsModificationAndRelatedRequestsTabComponent,
    PillPaymentTabComponent,
    DecisionLogTabComponent,
    TabsModule,
    RequestInfoComponent,
    DecisionAndAgreementComponent,
    TranslatePipe,
    SharedDecisionSectionComponent,
    BasicDataComponent,
    DateComponent,
    AttendanceComponent,
    EventManagerComponent,
    PlaceComponent,
    SupportingMaterialsEventComponent,
    ExhibitionDecisionAndAgreementComponent,
    AttachmentMultiFilePreviewComponent,
    LatestRequestDecisionsComponent,
    AttachmentOneFilePreviewComponent,
    TableEmptyStateComponent,
    PreviewCivilDefenseComponent
  ],
  templateUrl: './informative-decision.component.html',
  styleUrl: './informative-decision.component.scss',
})
export class InformativeDecisionComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  //#region injects
  dialog = inject(MatDialog);
  service = inject(InformativeService);
  alertService = inject(AlertService);
  activatedRoute = inject(ActivatedRoute);
  lookupService = inject(RegionService);

  //#endregion

  //#region variables
  items: MenuItem[] | undefined;
  InformativeData: Informative | undefined;
  attendance: any[] = [];
  regions: Lookup[] = [];
  //#endregion
  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.InformativeData = this.activatedRoute.snapshot.data['list'] as Informative;
    this.attendance = [{}];
    this.getRegions();
  }
  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { ...this.InformativeData, serviceTypeId: SERVICE_TYPE_ENUM.INFORMATIVE },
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
    const arName = this.InformativeData?.nameAr ?? '';
    const enName = this.InformativeData?.nameEn ?? '';
    const dialogRef = this.dialog.open(EditEventNameComponent as any, {
      ...this.dialogSize,
      data: { arName, enName },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onEventNameUpdated(result?.arName, result?.enName);
    });
  }

  openEditLocationModal(): void {
    const regions = this.regions;

    const dialogRef = this.dialog.open(EditLocationModalComponent as any, {
      ...this.dialogSize,
      data: {
        serviceData: this.InformativeData,
        regions: this.regions,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onLocationUpdated(result);
    });
  }

  onEventNameUpdated(arName: string, enName: string) {
    if (this.InformativeData) {
      this.InformativeData.nameAr = arName;
      this.InformativeData.nameEn = enName;
      this.saveInformative();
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
    if (this.InformativeData) {
      this.InformativeData.timeTo = timeTo;
      this.InformativeData.timeFrom = timeFrom;
      this.InformativeData.issueDateGregorian = formatDateToISO(issueDateGregorian);
      this.InformativeData.issueDateHijri = issueDateHijri;
      this.InformativeData.dueDateGregorian = formatDateToISO(dueDateGregorian);
      this.InformativeData.dueDateHijri = dueDateHijri;
      this.saveInformative();
    }
  }

  onLocationUpdated(data: any) {
    if (this.InformativeData) {
      this.InformativeData = data?.data;
      this.saveInformative();
    }
  }

  get serviceAttachments(): serviceAttachment[] {
    return this.InformativeData?.serviceAttachments ?? [];
  }

  //#region private methods
  private saveInformative() {
    this.service.updateInformativeInternal(this.InformativeData!).subscribe({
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
      appNumber: this.InformativeData?.applicationInbox?.applicationNumber ?? '—',
      serviceNameAr: this.InformativeData?.applicationInbox.serviceNameAr ?? '—',
      serviceNameEn: this.InformativeData?.applicationInbox.serviceNameEn ?? '—',
      userFullNameAr: this.InformativeData?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.InformativeData?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.InformativeData?.statusNameAr ?? '—',
      statusNameEn: this.InformativeData?.statusNameEn ?? '—',
      inboxCreationDate: this.InformativeData?.applicationInbox.creationDate ?? '—',
      employeeNameAr: this.InformativeData?.applicationInbox.employeeNameAr ?? '_',
      employeeNameEn: this.InformativeData?.applicationInbox.employeeNameEn ?? '_',
      fkCompanyId: this.InformativeData?.applicationInbox?.fkCompanyId,
      entityTypeId: this.InformativeData?.applicationInbox?.entityTypeId,
      entityAr: this.InformativeData?.entityNameAr ?? '_',
      entityEn: this.InformativeData?.entityNameEn ?? '_',
      managerLicenceNameAr: this.InformativeData?.applicationInbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.InformativeData?.applicationInbox?.managerLicenceNameEn,
      generalManagerNameAr: this.InformativeData?.applicationInbox?.generalManagerNameAr,
      generalManagerNameEn: this.InformativeData?.applicationInbox?.generalManagerNameEn,
      statusId: this.InformativeData?.applicationInbox?.fkStatusId,
      fkLinkedAccountId: this.InformativeData?.applicationInbox?.fkLinkedAccountId,
      serviceId: this.InformativeData?.applicationInbox?.fkServiceId,
      requestNumber: this.InformativeData?.applicationInbox?.requestNumber,
      licenseDocId: this.InformativeData?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.InformativeData?.applicationInbox?.licenseDocIdEn,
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
