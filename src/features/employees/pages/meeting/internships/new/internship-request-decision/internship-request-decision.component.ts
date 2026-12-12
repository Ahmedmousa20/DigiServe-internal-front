import { Component, inject, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { MatDialog } from '@angular/material/dialog';
import { SelectModule } from 'primeng/select';
import { TabsModule } from 'primeng/tabs';
import { ActivatedRoute } from '@angular/router';
import {
  MeetingHostPlaceModel,
  MeetingRequestApprovalModel,
  MeetingRequestOwnerDataModel,
  relatedRequestsModel,
  ServiceModel,
} from '@/models/services/workshops/new/WorkshopReadModel';
import { userProfile } from '@/models/features/Login/Profile';

import { filter, Subject, takeUntil, map } from 'rxjs';
import { updateInternalEmployee } from '@/models/services/workshops/new/updateInternalEmployee';

import { AlertService } from '@/services/shared/alert.service';
import { convertDate, dateToTimeOnlyString, formatDateToISO } from '@/utils/general-helper';
import { EditEventDateComponent } from '../../../../exhibition/introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { AuthService } from '@/services/auth/auth.service';
import { CookieService } from '@/services/shared/cookie.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { gatheringDetailsReadModel } from '@/models/services/gathering/new/gathering-read-model';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { AuditHistoryTabComponent } from '../../../shared-meeting-component/audit-history-tab/audit-history-tab.component';
import { RequestsModificationAndRelatedRequestsTabComponent } from '../../../shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component';
import { PillPaymentTabComponent } from '../../../shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionLogTabComponent } from '../../../shared-meeting-component/decision-log-tab/decision-log-tab.component';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../../shared-meeting-component/request-info/request-info.component';
import { DecisionAndAgreementComponent } from '../../../shared-meeting-component/decision-and-agreement/decision-and-agreement.component';
import {
  ClassificationTitle,
  ClassificationTitleComponent,
} from '../../../shared-meeting-component/order-data-shared-components/classification-title/classification-title.component';
import { EffectivenessDataComponent } from '../../../shared-meeting-component/order-data-shared-components/effectiveness-data/effectiveness-data.component';
import { EventOwnerComponent } from '../../../shared-meeting-component/order-data-shared-components/event-owner/event-owner.component';
import { HostVenueComponent } from '../../../shared-meeting-component/order-data-shared-components/host-venue/host-venue.component';
import { SupportingMaterialsEventComponent } from '../../../shared-meeting-component/order-data-shared-components/supporting-materials-event/supporting-materials-event.component';
import { CommonModule } from '@angular/common';
import { InternshipService } from '@/services/Services/meetings/internships/new/internship.service';
import {
  EditDateModalComponent,
  EditWorkshopDatesModalValue,
} from '../../../shared-meeting-component/edit-date-modal/edit-date-modal.component';
import {
  EditEventNamePayload,
  EditNameModalComponent,
} from '../../../shared-meeting-component/edit-name-modal/edit-name-modal.component';
import { EditLocationModalComponent } from '@/features/employees/pages/exhibition/introductory/introductory-preview/modals/edit-location-modal/edit-location-modal.component';
import { InternshipReadModel } from '@/models/services/internships/new/read-models/internship-read-model';
import { serviceAttachmentsModel } from '@/models/services/shared/service-attachment';
import { InternshipCategoryAndAddressReadModel } from '@/models/services/internships/new/read-models/internship-category-and-address-read-model';
import {
  InternshipClassificationTitle,
  InternshipClassificationTitleComponent,
} from '../internship-classification-title/internship-classification-title.component';
import { FileUploadComponent, FileUploadItem } from '../../../../../../../shared/file-upload';
import {
  UPDATE_MODAL_TYPE,
  UpdateServiceModel,
} from '@/models/shared/write-models/update/update-model';
import { EditInternshipNameModalComponent } from '../../modificaition/edit-name-modal/edit-internship-name-modal.component';
import { LatestRequestDecisionsComponent } from '@/features/employees/pages/exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { AttachmentMultiFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-multi-file-preview/attachment-multi-file-preview.component';
@Component({
  selector: 'app-internship-request-decision',
  imports: [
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
    ClassificationTitleComponent,
    EffectivenessDataComponent,
    EventOwnerComponent,
    HostVenueComponent,
    SupportingMaterialsEventComponent,
    CommonModule,
    SharedDecisionSectionComponent,
    TranslateModule,
    InternshipClassificationTitleComponent,
    FileUploadComponent,
    LatestRequestDecisionsComponent,
    AttachmentOneFilePreviewComponent,
    AttachmentMultiFilePreviewComponent,
  ],
  templateUrl: './internship-request-decision.component.html',
  styleUrl: './internship-request-decision.component.scss',
})
export class InternshipRequestDecisionComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  dialog = inject(MatDialog);
  items: MenuItem[] | undefined;

  data!: InternshipReadModel;
  private route = inject(ActivatedRoute);
  private internshipService = inject(InternshipService);
  private translate = inject(TranslateService);
  updatedData: updateInternalEmployee = new updateInternalEmployee();
  alertService = inject(AlertService);
  permissionService = inject(InboxPermissionService);
  currentUser?: LoggedInUser;
  authService = inject(AuthService);
  cookieService = inject(CookieService);

  private destroy$ = new Subject<void>();
  ngOnInit() {
    this.items = [{ label: this.translate.instant('REQUEST_DEATAILS.REQUEST_DETAILS_TITLE') }];
    this.data = this.route.snapshot.data['data'] as InternshipReadModel;
    this.currentUser = this.authService.getCurrentUser();
    this.setBreadcrumb();
    this.translate.onLangChange
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.setBreadcrumb());
  }

  private setBreadcrumb() {
    this.translate.get(['REQUEST_DEATAILS.REQUEST_DETAILS_TITLE']).subscribe((t) => {
      this.items = [{ label: t['REQUEST_DEATAILS.REQUEST_DETAILS_TITLE'] }];
    });
  }
  openEditDateModal(): void {
    this.dialog
      .open(EditEventDateComponent as any, {
        ...this.dialogSize,
        data: {
          issueDateGregorian: this.category.issueDateGregorian,
          issueDateHijri: this.category.issueDateHijri,
          dueDateGregorian: this.category.dueDateGregorian,
          dueDateHijri: this.category.dueDateHijri,
          timeFrom: this.category.issueAppointment,
          timeTo: this.category.dueAppointment,
          serviceTypeId: SERVICE_TYPE_ENUM.INTERNSHIP,
        },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((result: any) => {
        if (!result) return;

        const payload = new UpdateServiceModel();
        payload.requestNumber = this.data.requestNumber;
        payload.nameModel = null;
        payload.dateModel = {
          issueDateGregorian: formatDateToISO(result.issueDateGregorian) ?? '',
          dueDateGregorian: formatDateToISO(result.dueDateGregorian) ?? '',
          issueDateHijri: convertDate(result.issueDateGregorian, 'g', 'h'),
          dueDateHijri: convertDate(result.dueDateGregorian, 'g', 'h'),
          issueAppointment: result.timeFrom ? `${result.timeFrom}:00` : '',
          dueAppointment: result.timeTo ? `${result.timeTo}:00` : '',
        };
        delete (payload as any).$$__service_name__$$;

        this.internshipService.updateInternalEmployee(payload).subscribe({
          next: () => {
            this.category.issueDateGregorian = payload.dateModel!.issueDateGregorian as any;
            this.category.dueDateGregorian = payload.dateModel!.dueDateGregorian as any;
            this.category.issueAppointment = payload.dateModel!.issueAppointment as any;
            this.category.dueAppointment = payload.dateModel!.dueAppointment as any;
            this.category.issueDateHijri = payload.dateModel!.issueDateHijri as any;
            this.category.dueDateHijri = payload.dateModel!.dueDateHijri as any;
            this.afterSave();
          },
        });
      });
  }

  changeNameDialog(): void {
    const updateModel = new UpdateServiceModel().buildUpdateNameModel(
      UPDATE_MODAL_TYPE.INTERNSHIP,
      this.data.requestNumber,
      this.EffectivenessData.nameAr,
      this.EffectivenessData.nameEn,
      this.EffectivenessData.shortName
    );

    this.dialog
      .open(EditInternshipNameModalComponent, {
        ...this.dialogSize,
        data: updateModel,
      })
      .afterClosed()
      .subscribe((updated: UpdateServiceModel | null) => {
        if (!updated?.nameModel) return;
        this.EffectivenessData.nameAr = updated?.nameModel.nameAr;
        this.EffectivenessData.nameEn = updated?.nameModel.nameEn;
        this.EffectivenessData.shortName = updated?.nameModel.shortName;
        this.afterSave();
      });
  }

  openEditLocationModal(): void {
    const dialogRef = this.dialog.open(EditLocationModalComponent, {
      ...this.dialogSize,
      data: this.hostPlace,
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe();
  }

  get category(): InternshipCategoryAndAddressReadModel {
    return this.data.internshipCategoryAndAddressModel;
  }

  get owner(): MeetingRequestOwnerDataModel {
    return this.data.meetingRequestOwnerDataModel;
  }
  get serviceAttachments(): serviceAttachmentsModel[] {
    return [this.data.serviceAttachments];
  }
  get hostPlace(): MeetingHostPlaceModel {
    return this.data.meetingHostPlaceModel;
  }

  get approvals(): MeetingRequestApprovalModel {
    return this.data.meetingRequestApprovalModel;
  }

  get EffectivenessData(): any {
    return this.data.meetingRequestDataModel;
  }

  get requestActionLogs(): RequestActionLog[] {
    return this.data?.requestActionLogs ?? [];
  }

  // invoice: لو نوع invoice عندك هو Invoice (مش InvoiceModel) عدّل النوع هنا أو احذف import InvoiceModel
  get invoice(): any | null {
    return (this.data.invoice as any) ?? null;
  }

  get service(): ServiceModel {
    return this.data.internshipCategoryAndAddressModel.service;
  }
  get userProfile(): userProfile {
    return this.data.meetingRequestOwnerDataModel.creationUser;
  }
  get applicationInboxRequest(): ApplicationInboxRequest {
    return this.data.applicationInboxRequest;
  }
  get relatedRequestsModel(): relatedRequestsModel[] {
    return this.data.relatedRequestsModel;
  }

  get requestInfo(): requestInfo {
    return {
      appNumber: this.data?.applicationInboxRequest?.applicationNumber ?? '—',
      serviceNameAr: this.service?.nameAr ?? '—',
      serviceNameEn: this.service?.name ?? '—',
      userFullNameAr: this.owner?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.owner?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.applicationInboxRequest?.statusNameAr ?? '—',
      statusNameEn: this.applicationInboxRequest?.statusNameEn ?? '—',
      inboxCreationDate: this.applicationInboxRequest?.creationDate ?? '—',
      employeeNameAr: this.applicationInboxRequest.employeeNameAr,
      employeeNameEn: this.applicationInboxRequest.employeeNameEn,
      statusId: this.applicationInboxRequest?.fkStatusId ?? 0,
      fkCompanyId: this.applicationInboxRequest?.fkCompanyId ?? '—',
      entityTypeId: this.applicationInboxRequest?.entityTypeId ?? '—',
      entityAr: this.data?.entityNameAr ?? '—',
      entityEn: this.data?.entityNameEn ?? '—',
      managerLicenceNameAr: this.applicationInboxRequest?.managerLicenceNameAr ?? '—',
      managerLicenceNameEn: this.applicationInboxRequest?.managerLicenceNameEn ?? '—',
      generalManagerNameAr: this.applicationInboxRequest?.generalManagerNameAr ?? '—',
      generalManagerNameEn: this.applicationInboxRequest?.generalManagerNameEn ?? '—',
      fkLinkedAccountId: this.applicationInboxRequest?.fkLinkedAccountId,
      serviceId: this.applicationInboxRequest?.fkServiceId ?? 0,
      requestNumber: this.applicationInboxRequest?.requestNumber,
      fkStatusId: this.applicationInboxRequest?.fkStatusId ?? 0,
      licenseDocId: this.applicationInboxRequest?.licenseDocId,
      licenseDocIdEn: this.applicationInboxRequest?.licenseDocIdEn,
    };
  }
  get InternshipClassificationTitle(): InternshipClassificationTitle {
    return {
      ClassificationTypeAr: this.service.nameAr,
      ClassificationTypeEn: this.service.name,
      CategoryNameAr: this.category.category.nameAr,
      CategoryNameEn: this.category.category.nameEn,
      GroupNameAr: this.category.group.nameAr,
      GroupNameEn: this.category.group.name,
      economicSectionAr: this.category.economicSection.nameAr,
      economicSectionEn: this.category.economicSection.nameEn,
      participantTypeNameEn: this.category.participantType?.lookupEn ?? null,
      participantTypeNameAr: this.category.participantType?.lookupAr ?? null,
      descriptionAr: this.category.description,
      descriptionEn: this.category.description,
      internationalAttendeesNumber: this.category.internationalAttendeesNumber,
      localAttendeesNumber: this.category.localAttendeesNumber,
      internshipTypeNameEn: this.category.internshipType?.lookupEn,
      internshipTypeNameAr: this.category.internshipType?.lookupAr,
      organizationTechnicalVocationalInternshipDocId:
        this.category.organizationTechnicalVocationalInternshipDocId ?? '',
      professionalAccreditationNumber: this.category.professionalAccreditationNumber ?? '',
      dueAppointment: this.category.dueAppointment,
      issueAppointment: this.category.issueAppointment,
      dueDateGregorian: this.category.dueDateGregorian,
      issueDateGregorian: this.category.issueDateGregorian,
      dueDateHijri: this.category.dueDateHijri,
      issueDateHijri: this.category.issueDateHijri,
      levelOfMediaCoveragesSepratedByComma: this.category.levelOfMediaCoveragesSepratedByComma,
      participantType: this.category.participantType,
    };
  }
  // helper
  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.applicationInboxRequest,
      this.cookieService.getUserRole() ?? []
    );
  }

  private afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  get durationDays(): number | null {
    const start = this.category?.issueDateGregorian;
    const end = this.category?.dueDateGregorian;

    if (!start || !end) return null;

    const s = new Date(start);
    const e = new Date(end);

    if (isNaN(s.getTime()) || isNaN(e.getTime())) return null;

    const diff = e.getTime() - s.getTime();
    if (diff < 0) return null;

    return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
  }
}
