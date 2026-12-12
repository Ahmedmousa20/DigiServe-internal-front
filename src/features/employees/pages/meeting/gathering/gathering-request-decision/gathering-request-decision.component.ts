import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { MatDialog } from '@angular/material/dialog';

import { SelectModule } from 'primeng/select';

import { AuditHistoryTabComponent } from '../../shared-meeting-component/audit-history-tab/audit-history-tab.component';
import { RequestsModificationAndRelatedRequestsTabComponent } from '../../shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component';
import { PillPaymentTabComponent } from '../../shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionLogTabComponent } from '../../shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { TabsModule } from 'primeng/tabs';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../shared-meeting-component/request-info/request-info.component';
import { EditWorkshopDatesModalValue } from '../../shared-meeting-component/edit-date-modal/edit-date-modal.component';
import { EditEventDateComponent } from '../../../exhibition/introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import {
  EditEventNamePayload,
  EditNameModalComponent,
} from '../../shared-meeting-component/edit-name-modal/edit-name-modal.component';
import { DecisionAndAgreementComponent } from '../../shared-meeting-component/decision-and-agreement/decision-and-agreement.component';
import { ActivatedRoute } from '@angular/router';
import {
  ApplicantInboxRequestModel,
  MeetingHostPlaceModel,
  MeetingRequestApprovalModel,
  MeetingRequestCategoryAndAddressModel,
  MeetingRequestDataModel,
  MeetingRequestOwnerDataModel,
  relatedRequestsModel,
  serviceAttachment,
  ServiceModel,
  WorkshopDetailsReadModel,
} from '@/models/services/workshops/new/WorkshopReadModel';
import { userProfile } from '@/models/features/Login/Profile';
import {
  ClassificationTitle,
  ClassificationTitleComponent,
} from '../../shared-meeting-component/order-data-shared-components/classification-title/classification-title.component';

import { EffectivenessDataComponent } from '../../shared-meeting-component/order-data-shared-components/effectiveness-data/effectiveness-data.component';
import { EventOwnerComponent } from '../../shared-meeting-component/order-data-shared-components/event-owner/event-owner.component';
import { HostVenueComponent } from '../../shared-meeting-component/order-data-shared-components/host-venue/host-venue.component';
import { SupportingMaterialsEventComponent } from '../../shared-meeting-component/order-data-shared-components/supporting-materials-event/supporting-materials-event.component';
import { EditLocationModalComponent } from '../../../exhibition/introductory/introductory-preview/modals/edit-location-modal/edit-location-modal.component';

import { CommonModule } from '@angular/common';
import { filter, Subject, takeUntil } from 'rxjs';
import { WorkshopInternalUpdateEmployeeService } from '@/services/Services/meetings/workshop-internal-update-employee.service';
import { updateInternalEmployee } from '@/models/services/workshops/new/updateInternalEmployee';

import { AlertService } from '@/services/shared/alert.service';
import { convertDate, formatDateToISO } from '@/utils/general-helper';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { AuthService } from '@/services/auth/auth.service';
import { CookieService } from '@/services/shared/cookie.service';
import { TranslateModule } from '@ngx-translate/core';
import { gatheringDetailsReadModel } from '@/models/services/gathering/new/gathering-read-model';
import { gatheringInternalUpdateEmployeeService } from '@/services/Services/meetings/gathering/new/gathering-internal-update-employee.service';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { AttachmentMultiFilePreviewComponent } from '../../../../../../shared/file-upload/attachment-multi-file-preview/attachment-multi-file-preview.component';
import { InternshipClassificationTitleComponent } from '../../internships/new/internship-classification-title/internship-classification-title.component';
import { LanguageService } from '@/services/shared/language.service';
import { LatestRequestDecisionsComponent } from '../../../exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
@Component({
  selector: 'app-gathering-request-decision',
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
    AttachmentMultiFilePreviewComponent,
    InternshipClassificationTitleComponent,
    LatestRequestDecisionsComponent,
  ],
  templateUrl: './gathering-request-decision.component.html',
  styleUrl: './gathering-request-decision.component.scss',
})
export class gatheringRequestDecisionComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  dialog = inject(MatDialog);
  items: MenuItem[] | undefined;

  // attendance: any[] = [];
  data!: gatheringDetailsReadModel;
  private route = inject(ActivatedRoute);
  private gatheringInternalUpdateEmployeeService = inject(gatheringInternalUpdateEmployeeService);
  updatedData: updateInternalEmployee = new updateInternalEmployee();
  alertService = inject(AlertService);
  permissionService = inject(InboxPermissionService);
  currentUser?: LoggedInUser;
  authService = inject(AuthService);
  cookieService = inject(CookieService);
  languageService = inject(LanguageService);

  private destroy$ = new Subject<void>();
  ngOnInit() {
    this.items = [{ label: 'COMMON.requestDetails' }];
    this.data = this.route.snapshot.data['data'] as gatheringDetailsReadModel;
    this.currentUser = this.authService.getCurrentUser();
    console.log(this.data);
  }
  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: {
        issueDateGregorian: this.category.issueDateGregorian,
        issueDateHijri: this.category.issueDateHijri,
        dueDateGregorian: this.category.dueDateGregorian,
        dueDateHijri: this.category.dueDateHijri,
        timeFrom: this.category.issueAppointment,
        timeTo: this.category.dueAppointment,
        serviceTypeId: SERVICE_TYPE_ENUM.GATHERING,
      },
      disableClose: true,
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        if (!result) return;

        const dateModel: any = {
          issueDateGregorian: formatDateToISO(result.issueDateGregorian) as any,
          dueDateGregorian: formatDateToISO(result.dueDateGregorian) as any,
          issueDateHijri: convertDate(result.issueDateGregorian, 'g', 'h') as any,
          dueDateHijri: convertDate(result.dueDateGregorian, 'g', 'h') as any,
          issueAppointment: result.timeFrom ? `${result.timeFrom}:00` : null,
          dueAppointment: result.timeTo ? `${result.timeTo}:00` : null,
        };
        this.updatedData.dateModel = dateModel;
        this.submitData();
      });
  }

  openEditNameModal(): void {
    // مثال: دي الداتا الحالية اللي عايز تعدلها
    const oldData: EditEventNamePayload = {
      nameAr: this.EffectivenessData.nameAr,
      nameEn: this.EffectivenessData.nameEn,
      shortName: this.EffectivenessData.shortName,
    };

    const dialogRef = this.dialog.open(EditNameModalComponent, {
      ...this.dialogSize,
      data: oldData,
      disableClose: true, // اختياري
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        if (!result) return;
        this.updatedData.nameModel = result;
        this.submitData();

        // 2) ابعتها API
        // this.service.updateEvent(this.event.id, result).subscribe(...)
      });
  }
  openEditLocationModal(): void {
    const dialogRef = this.dialog.open(EditLocationModalComponent, {
      ...this.dialogSize,
      data: this.hostPlace,
      disableClose: true, // اختياري
    });

    dialogRef.afterClosed().subscribe();
  }
  // getters typed
  get category(): MeetingRequestCategoryAndAddressModel {
    return this.data.meetingRequestCategoryAndAddressModel;
  }

  get owner(): MeetingRequestOwnerDataModel {
    return this.data.meetingRequestOwnerDataModel;
  }
  get serviceAttachments(): serviceAttachment[] {
    return this.data.serviceAttachment;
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
    return this.data.meetingRequestCategoryAndAddressModel.service;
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

  /**
   * ✅ requestInfo typed بدل any
   * مع حماية null/undefined عشان لو أي object اتأخر/ناقص.
   */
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
      employeeNameAr: this.applicationInboxRequest?.employeeNameAr ?? '—',
      employeeNameEn: this.applicationInboxRequest?.employeeNameEn ?? '—',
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
      licenseDocId: this.applicationInboxRequest?.licenseDocId,
      licenseDocIdEn: this.applicationInboxRequest?.licenseDocIdEn,
    };
  }
  get ClassificationTitle(): ClassificationTitle {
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
    };
  }
  // helper

  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.applicationInboxRequest,
      this.cookieService.getUserRole() ?? []
    );
  }

  submitData() {
    this.updatedData.requestNumber = this.data.requestNumber;
    delete (this.updatedData as any).$$__service_name__$$;

    this.gatheringInternalUpdateEmployeeService.updateInternalEmployee(this.updatedData).subscribe({
      next: (res) => {
        if (res.status == 200) {
          console.log(res);
          // ✅ update UI for name
          if (this.updatedData.nameModel) {
            this.EffectivenessData.nameAr = this.updatedData.nameModel.nameAr ?? '';
            this.EffectivenessData.nameEn = this.updatedData.nameModel.nameEn ?? '';
            this.EffectivenessData.shortName = this.updatedData.nameModel.shortName ?? '';
          }

          if (this.updatedData.dateModel) {
            const d = this.updatedData.dateModel;

            this.category.issueDateGregorian = d.issueDateGregorian
              ? d.issueDateGregorian.toString()
              : this.category.issueDateGregorian;
            this.category.dueDateGregorian = d.dueDateGregorian
              ? d.dueDateGregorian.toString()
              : this.category.dueDateGregorian;
            this.category.issueDateHijri = d.issueDateHijri
              ? d.issueDateHijri.toString()
              : this.category.issueDateHijri;
            this.category.dueDateHijri = d.dueDateHijri
              ? d.dueDateHijri.toString()
              : this.category.dueDateHijri;
            this.EffectivenessData.issueAppointment =
              d.issueAppointment ?? this.EffectivenessData.issueAppointment;
            this.EffectivenessData.dueAppointment =
              d.dueAppointment ?? this.EffectivenessData.dueAppointment;
          }

          this.afterSave();
        }
      },
    });
  }

  private afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }
  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    this.destroy$.next();
    this.destroy$.complete();
  }
  get durationDays(): number | null {
    const start = this.category?.issueDateGregorian;
    const end = this.category?.dueDateGregorian;

    if (!start || !end) return null;

    const s = new Date(start);
    const e = new Date(end);

    // invalid dates
    if (isNaN(s.getTime()) || isNaN(e.getTime())) return null;

    const diff = e.getTime() - s.getTime();
    if (diff < 0) return null;

    // inclusive days (+1). Remove +1 if you want exclusive.
    return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
  }

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.languageService.getLocalizedValueArAndEn(item, baseProperty);
  }

  getLocalizedArAndEn(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  totalAttendees(): number {
    return (
      (this.data?.meetingRequestCategoryAndAddressModel?.localAttendeesNumber || 0) +
      (this.data?.meetingRequestCategoryAndAddressModel?.internationalAttendeesNumber || 0)
    );
  }
}
