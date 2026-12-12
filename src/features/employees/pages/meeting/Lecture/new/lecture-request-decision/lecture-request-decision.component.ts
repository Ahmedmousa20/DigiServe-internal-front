import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { MatDialog } from '@angular/material/dialog';

import { SelectModule } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { relatedRequestsModel } from '@/models/services/workshops/new/WorkshopReadModel';

import { TabsModule } from 'primeng/tabs';

import { ActivatedRoute } from '@angular/router';
import {
  MeetingHostPlaceModel,
  MeetingRequestApprovalModel,
  MeetingRequestCategoryAndAddressModel,
  MeetingRequestDataModel,
  MeetingRequestOwnerDataModel,
  serviceAttachment,
  ServiceModel,
  Speaker,
} from '../../../../../../../core/Interfaces/interfaces';
import { userProfile } from '@/models/features/Login/Profile';

import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { AlertService } from '@/services/shared/alert.service';
import { convertDate, formatDateToISO } from '@/utils/general-helper';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { AuthService } from '@/services/auth/auth.service';
import { CookieService } from '@/services/shared/cookie.service';
import { TranslateModule } from '@ngx-translate/core';
import { AuditHistoryTabComponent } from '../../../shared-meeting-component/audit-history-tab/audit-history-tab.component';
import { RequestsModificationAndRelatedRequestsTabComponent } from '../../../shared-meeting-component/requests-modification-and-related-requests-tab/requests-modification-and-related-requests-tab.component';
import { PillPaymentTabComponent } from '../../../shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionLogTabComponent } from '../../../shared-meeting-component/decision-log-tab/decision-log-tab.component';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../../shared-meeting-component/request-info/request-info.component';
import {
  ClassificationTitle,
  ClassificationTitleComponent,
} from '../../../shared-meeting-component/order-data-shared-components/classification-title/classification-title.component';
import { DecisionAndAgreementComponent } from '../../../shared-meeting-component/decision-and-agreement/decision-and-agreement.component';
import { EventOwnerComponent } from '../../../shared-meeting-component/order-data-shared-components/event-owner/event-owner.component';
import { HostVenueComponent } from '../../../shared-meeting-component/order-data-shared-components/host-venue/host-venue.component';
import { EffectivenessDataComponent } from '../../../shared-meeting-component/order-data-shared-components/effectiveness-data/effectiveness-data.component';
import { SupportingMaterialsEventComponent } from '../../../shared-meeting-component/order-data-shared-components/supporting-materials-event/supporting-materials-event.component';
import {
  EditEventNamePayload,
  EditNameModalComponent,
} from '../../../shared-meeting-component/edit-name-modal/edit-name-modal.component';
import { EditLocationModalComponent } from '@/features/employees/pages/exhibition/consumptive/consumptive-preview/modals/edit-location-modal/edit-location-modal.component';
import { updateInternalEmployee } from '@/models/services/workshops/new/updateInternalEmployee';
import { LectureDetailsReadModel } from '@/models/services/lecture/new/lectureReadModel';
import { LectureInternalUpdateEmployeeService } from '@/services/Services/meetings/lecture/lecture-internal-update-employee.service';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { EditDateModalComponent } from '../edit-date-modal/edit-date-modal.component';
import { LatestRequestDecisionsComponent } from '@/features/employees/pages/exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { AttachmentMultiFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-multi-file-preview/attachment-multi-file-preview.component';
@Component({
  selector: 'app-lecture-request-decision',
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
    LatestRequestDecisionsComponent,
    AttachmentMultiFilePreviewComponent,
  ],
  templateUrl: './lecture-request-decision.component.html',
  styleUrl: './lecture-request-decision.component.scss',
})
export class LectureRequestDecisionComponent {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  tabValue: string = '0';

  dialog = inject(MatDialog);
  items: MenuItem[] | undefined;

  // attendance: any[] = [];
  data!: LectureDetailsReadModel;
  private route = inject(ActivatedRoute);

  private LectureInternalUpdateEmployeeService = inject(LectureInternalUpdateEmployeeService);
  updatedData: updateInternalEmployee = new updateInternalEmployee();
  alertService = inject(AlertService);
  permissionService = inject(InboxPermissionService);
  currentUser?: LoggedInUser;
  authService = inject(AuthService);
  cookieService = inject(CookieService);
  langService = inject(LanguageService);
  getPropretyArAndEnDynamic = this.langService.getPropretyArAndEnDynamic;
  private destroy$ = new Subject<void>();
  ngOnInit() {
    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    // this.attendance = [{}];
    this.data = this.route.snapshot.data['data'] as LectureDetailsReadModel;
    this.currentUser = this.authService.getCurrentUser();

    console.log('lectureReadModel', this.data);
  }
  openEditDateModal(): void {
    const oldData: any = {
      issueDateGregorian: this.data?.meetingRequestCategoryAndAddressModel?.issueDateGregorian,
      issueDateHijri: this.data?.meetingRequestCategoryAndAddressModel?.issueDateHijri,
      dueAppointment: this.category.dueAppointment,
      issueAppointment: this.category.issueAppointment,
    };

    const dialogRef = this.dialog.open(EditDateModalComponent, {
      ...this.dialogSize,
      data: oldData,
      disableClose: true,
    });

    dialogRef
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe((result) => {
        if (!result) return;
        result.issueDateGregorian = formatDateToISO(result?.issueDateGregorian);
        this.updatedData.dateModel = result;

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

  get approvals(): any {
    return this.data.meetingRequestApprovalModel;
  }

  get EffectivenessData(): any {
    return this.data.meetingRequestDataModel;
  }

  // invoice: لو نوع invoice عندك هو Invoice (مش InvoiceModel) عدّل النوع هنا أو احذف import InvoiceModel
  get invoice(): any | null {
    return (this.data.invoice as any) ?? null;
  }
  get externalSpeakerModel(): Speaker {
    return this.data.externalSpeakerModel;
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
      employeeNameAr: '_',
      employeeNameEn: '_',
      fkCompanyId: this.applicationInboxRequest?.fkCompanyId,
      entityTypeId: this.applicationInboxRequest?.entityTypeId,
      entityAr: this.data?.entityNameAr,
      entityEn: this.data?.entityNameEn,
      managerLicenceNameAr: this.applicationInboxRequest?.managerLicenceNameAr,
      managerLicenceNameEn: this.applicationInboxRequest?.managerLicenceNameEn,
      generalManagerNameAr: this.applicationInboxRequest?.generalManagerNameAr,
      generalManagerNameEn: this.applicationInboxRequest?.generalManagerNameEn,
      statusId: this.applicationInboxRequest?.fkStatusId ?? 0,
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
      participantTypeNameEn: this.category.activeParticipant?.lookupEn ?? null,
      participantTypeNameAr: this.category.activeParticipant?.lookupAr ?? null,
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

    this.LectureInternalUpdateEmployeeService.updateInternalEmployee(this.updatedData).subscribe({
      next: (res) => {
        if (res.status == 200) {
          if (this.updatedData.nameModel) {
            this.EffectivenessData.nameAr = this.updatedData.nameModel.nameAr ?? '';
            this.EffectivenessData.nameEn = this.updatedData.nameModel.nameEn ?? '';
            this.EffectivenessData.shortName = this.updatedData.nameModel.shortName ?? '';
          }
          if (this.updatedData.dateModel) {
            this.category.issueAppointment = this.updatedData.dateModel?.issueAppointment ?? null;
            this.category.dueAppointment = this.updatedData.dateModel?.dueAppointment ?? null;
            this.category.issueDateGregorian =
              this.updatedData.dateModel?.issueDateGregorian ?? null;
            this.category.issueDateHijri = this.updatedData.dateModel?.issueDateHijri ?? null;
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
  isEnglish(): boolean {
    return this.langService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }
  convertDateToHigiri(date: any) {
    return convertDate(date, 'g', 'h');
  }
  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getLocalizedValueArAndEn(item, baseProperty);
  }
}
