// #region Imports
import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

import { MatDialog } from '@angular/material/dialog';

import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { TranslateModule } from '@ngx-translate/core';

// Local components (dialogs / modals)
import { EditEventDateComponent } from '../../../../exhibition/introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { formatDateToISO } from '@/utils/general-helper';
import { EditNameModalComponent } from '../modals/edit-name-modal/edit-name-modal.component';
import { EditRequestNotesModalComponent } from './../modals/edit-request-notes-modal/edit-request-notes-modal.component';
import { UserDeatilsModalComponent } from '../../../shared-meeting-component/user-deatils-modal/user-deatils-modal.component';

// Models / services / enums / utils
import { WorkshopModificationSummaryReadModel } from '@/models/services/workshops/modification/readModels/workshop-modification-summary-read-model.ts';
import { UpdateMeetingModification } from '@/models/services/workshops/modification/writeModels/update-workshop-modification-model';

import { NoteTemplateService } from '@/models/shared/Services/note-template.Service';
import { TakeDecisionService } from '@/models/shared/Services/take-decision.service ';

import { NoteTemplate } from '@/models/shared/NoteTemplate ';
import { ReplyMessage } from '@/models/shared/ReplyMessage ';
import { TakeDecision } from '@/models/shared/TakeDecision ';

import { DICISION_ENUM } from '@/enums/Decision ';
import { LanguageService } from '@/services/shared/language.service';

import { convertDate, resolveStatusStyle } from '@/utils/general-helper';
import { FileUploadComponent } from '../../../../../../../shared/file-upload';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { CookieService } from '@/services/shared/cookie.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { DecisionLogTabComponent } from '../../../shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { WorkshopModificationUpdateService } from '@/services/Services/meetings/workshop-modification-update.service';
import { MeetingModificationTitleComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-title/meeting-modification-title.component';
import { MeetingModificationEditReasonTypeComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-edit-reason-type/meeting-modification-edit-reason-type.component';
import { MettingModificationDateComponent } from '../../../shared-meeting-component/modification-preview-accordions/metting-modification-date/metting-modification-date.component';
import { MettingModificationPlaceComponent } from '../../../shared-meeting-component/modification-preview-accordions/metting-modification-place/metting-modification-place.component';
import { LatestRequestDecisionsComponent } from '@/features/employees/pages/exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { AlertService } from '@/services/shared/alert.service';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../../shared-meeting-component/request-info/request-info.component';
import { PillPaymentTabComponent } from '../../../shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionAndAgreementComponent } from '../../../shared-meeting-component/decision-and-agreement/decision-and-agreement.component';
import { MeetingRequestApprovalModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { MeetingModificationTermsApprovalComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-terms-approval/meeting-modification-terms-approval.component';
// #endregion

@Component({
  selector: 'app-licensing-officer-edit-request',
  standalone: true,
  imports: [
    // UI
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    TabsModule,
    SelectModule,
    DatePickerModule,
    InputTextModule,
    TranslateModule,
    // Forms
    FormsModule,
    ReactiveFormsModule,
    // Utilities
    CommonModule,
    DatePipe,
    // Shared components
    FileUploadComponent,
    SharedDecisionSectionComponent,
    DecisionLogTabComponent,
    MeetingModificationTitleComponent,
    MeetingModificationEditReasonTypeComponent,
    MettingModificationDateComponent,
    MettingModificationPlaceComponent,
    LatestRequestDecisionsComponent,
    RequestInfoComponent,
    PillPaymentTabComponent,
    DecisionAndAgreementComponent,
    MeetingModificationTermsApprovalComponent,
  ],
  templateUrl: './licensing-officer-edit-request.component.html',
  styleUrl: './licensing-officer-edit-request.component.scss',
})
export class LicensingOfficerEditRequestComponent {
  // #region DI
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  alertService = inject(AlertService);

  private readonly noteTemplateService = inject(NoteTemplateService);
  private readonly takeDecisionService = inject(TakeDecisionService);
  readonly langService = inject(LanguageService);
  private readonly workshopUpdateService = inject(WorkshopModificationUpdateService);

  // #endregion

  // #region UI State
  tabValue: string = '0';

  items: MenuItem[] | undefined;

  readonly dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };

  isDecisionSectionVisible: boolean = true;
  // #endregion

  // #region Data Models
  summary!: WorkshopModificationSummaryReadModel;
  summaryForm!: FormGroup;
  updateWorkshopModification!: UpdateMeetingModification;

  APPLICATION_STATUS_ENUM = APPLICATION_STATUS_ENUM;
  // #endregion

  // #region Decision / Notes State
  Decision = DICISION_ENUM;
  DecisionEnum = DICISION_ENUM;

  selectedDecision: DICISION_ENUM | null = null;
  upgradeToManager: boolean = false;

  internalMessage: string = '';
  externalMessage: string = '';

  noteTemplates: NoteTemplate[] = [];
  selectedTemplateId: number | null = null;
  selectedTemplateContent: string | null = null;
  // #endregion

  // IMPORTANT: now inbox is nested: summary.modification.applicationInbox
  applicationInbox: any = null;

  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  userProfile: any;
  // #region Lifecycle
  ngOnInit() {
    this.initBreadcrumb();
    this.loadSummaryFromResolver();
    this.initForm();
    this.loadTemplates();

    this.userProfile = this.summary.modification?.creationUser;
  }
  // #endregion

  // #region Init Helpers
  private initBreadcrumb() {
    this.items = [{ label: 'WORKSHOP_MOD.PAGE_TITLE' }];
  }

  private loadSummaryFromResolver() {
    this.summary = this.route.snapshot.data['list'] as WorkshopModificationSummaryReadModel;

    console.log(this.summary);
    this.applicationInbox = this.summary?.modification?.applicationInbox ?? null;
  }

  private initForm() {
    this.summaryForm = this.fb.group(this.summary.buildForm().controls);
  }
  // #endregion

  // #region Templates
  loadTemplates() {
    this.noteTemplateService.load().subscribe({
      next: (res) => {
        this.noteTemplates = res;
      },
      error: (err) => console.error(err),
    });
  }

  onTemplateSelect(content: string) {
    this.internalMessage = content;
  }
  // #endregion

  // #region Submit Decision
  submitDecision() {
    if (!this.summary) return;

    const message: ReplyMessage = {
      id: 0,
      internalMessage: this.internalMessage,
      externalMessage: this.externalMessage,
    };

    const payload: TakeDecision = {
      requestNumber: this.summary.requestNumber,
      decision: this.selectedDecision!,
      upgradeToManager: this.upgradeToManager,
      finalDecision: false,
      message,
    };

    this.takeDecisionService.takeDecision(payload).subscribe({
      next: () => { },
      error: (err) => console.error(err),
    });
  }
  // #endregion

  // #region Dialogs

  changeDateDialog(): void {
    const mod = this.summary?.modification;
    if (!mod) return;

    const modificationId = this.summary?.modification?.id ?? this.summary?.id;

    if (!modificationId) {
      console.error('Missing modification id', this.summary);
      return;
    }

    this.dialog
      .open(EditEventDateComponent as any, {
        ...this.dialogSize,
        data: {
          issueDateGregorian: mod.issueDateGregorian,
          issueDateHijri: mod.issueDateHijri,
          dueDateGregorian: mod.dueDateGregorian,
          dueDateHijri: mod.dueDateHijri,
          timeFrom: mod.issueAppointment,
          timeTo: mod.dueAppointment,
          serviceTypeId: SERVICE_TYPE_ENUM.WORKSHOP,
        },
      })
      .afterClosed()
      .subscribe((result: any) => {
        if (!result) return;

        const updated = Object.assign(new UpdateMeetingModification(), {
          id: modificationId,

          nameAr: mod.nameAr,
          nameEn: mod.nameEn,
          shortName: mod.shortName,

          issueAppointment: result.timeFrom ? `${result.timeFrom}:00` : null,
          dueAppointment: result.timeTo ? `${result.timeTo}:00` : null,

          issueDateGregorian: formatDateToISO(result.issueDateGregorian),
          dueDateGregorian: formatDateToISO(result.dueDateGregorian),

          issueDateHijri: convertDate(result.issueDateGregorian, 'g', 'h'),
          dueDateHijri: convertDate(result.dueDateGregorian, 'g', 'h'),
        });

        this.workshopUpdateService.updateWorkshopModification(modificationId, updated).subscribe({
          next: (res) => {
            Object.assign(mod, updated);
            this.afterSave();
          },
          error: (err: any) => console.error(err),
        });
      });
  }

  changeNameDialog(): void {
    const mod = this.summary?.modification;
    if (!mod) return;

    const modificationId = this.summary?.modification?.id ?? this.summary?.id;

    if (!modificationId) {
      console.error('Missing modification id', this.summary);
      return;
    }

    const dialogModel = Object.assign(new UpdateMeetingModification(), {
      id: modificationId,

      nameAr: mod.nameAr,
      nameEn: mod.nameEn,
      shortName: mod.shortName,

      issueAppointment: mod.issueAppointment,
      dueAppointment: mod.dueAppointment,

      issueDateGregorian: mod.issueDateGregorian,
      dueDateGregorian: mod.dueDateGregorian,

      issueDateHijri: mod.issueDateHijri,
      dueDateHijri: mod.dueDateHijri,
    });

    this.dialog
      .open(EditNameModalComponent, {
        ...this.dialogSize,
        data: dialogModel,
      })
      .afterClosed()
      .subscribe((updated: UpdateMeetingModification | null) => {
        if (!updated) return;

        this.summary.modification.nameAr = updated.nameAr;
        this.summary.modification.nameEn = updated.nameEn;
        this.summary.modification.shortName = updated.shortName;
        this.afterSave();
      });
  }

  private afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }

  viewDetailsModal(): void {
    const base = this.summary?.baseRequest;

    this.dialog.open(UserDeatilsModalComponent, {
      ...this.dialogSize,
      data: {
        // NAME
        fullNameAr: base?.applicantNameAr,
        fullNameEn: base?.applicantName,

        // NATIONAL ID (template shows it as NATIONAL_ID)
        nationalId: this.summary?.licenceNumber,

        // LOOKUPS (template expects objects for getArAndEnProprety)
        nationality: {
          lookupAr: base?.applicantNationalityAr,
          lookupEn: base?.applicantNationality,
        },
        gender: {
          lookupAr: base?.applicantGenderAr,
          lookupEn: base?.applicantGender,
        },
        educationLevel: {
          lookupAr: base?.applicantEducationLevelAr,
          lookupEn: base?.applicantEducationLevel,
        },
        region: {
          lookupAr: base?.regionAr,
          lookupEn: base?.region,
        },
        city: {
          lookupAr: base?.cityNameAr,
          lookupEn: base?.cityName,
        },

        // BIRTHDATE
        birthDate: base?.applicantBirthDate ? new Date(base.applicantBirthDate as any) : null,

        // CONTACT
        phoneNumber: base?.applicantPhoneNumber,
        email: base?.applicantEmail,
      },
    });
  }

  viewNotesModal() {
    const dialogRef = this.dialog.open(EditRequestNotesModalComponent as any, this.dialogSize);
    dialogRef.afterClosed().subscribe();
    this.dialog.open(EditNameModalComponent as any, this.dialogSize);
  }
  // #endregion

  // #region Localization Helpers
  private readonly locationDetailsDialog = inject(LocationDetailsDialogService);

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  /** تفاصيل المقر من ملخص الطلب الأصلي */
  canOpenBaseLocationDetails(): boolean {
    return !!(this.summary?.baseRequest as any)?.locationId;
  }

  openBaseLocationDetails(): void {
    this.locationDetailsDialog.open((this.summary?.baseRequest as any)?.locationId);
  }
  // #endregion

  canDecide(): boolean {
    if (!this.applicationInbox) return false;
    return this.permissionService.canDecide(
      this.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  onDecisionSubmit(decision: any): void {
    console.log('Decision submitted:', decision);
  }

  onDecisionCancel(): void {
    console.log('Decision canceled');
  }

  onDecisionChange(decision: any): void {
    console.log('Decision changed:', decision);
  }

  underProcessingStatuses: number[] = [
    this.APPLICATION_STATUS_ENUM.UnderProcessing,
    this.APPLICATION_STATUS_ENUM.PendingRequestSelection,
    this.APPLICATION_STATUS_ENUM.AwaitingResponsibleDecision,
    this.APPLICATION_STATUS_ENUM.AwaitingManagerDecision,
    this.APPLICATION_STATUS_ENUM.AwaitingGeneralManagerDecision,
    this.APPLICATION_STATUS_ENUM.ReturnedAfterCompletingRequirements,
    this.APPLICATION_STATUS_ENUM.AwaitingModification,
    this.APPLICATION_STATUS_ENUM.ReturnedAfterModification,
  ];

  getStatusStyle(statusId: number) {
    return resolveStatusStyle(statusId, this.APPLICATION_STATUS_ENUM, this.underProcessingStatuses);
  }

  navigateToOriginalWorkshop(): void {
    if (this.summary?.requestNumber) {
      this.router.navigate(['/workshop-request-decision', this.summary.requestNumber]);
    }
  }

  get approvals(): MeetingRequestApprovalModel {
    return this.summary.modification.meetingRequestApprovalModel;
  }

  get requestInfo(): requestInfo {
    return {
      appNumber: this.summary?.modification?.applicationNumber ?? '—',
      serviceNameAr: this.summary?.modification?.applicationInbox?.serviceNameAr ?? '—',
      serviceNameEn: this.summary?.modification?.applicationInbox?.serviceNameEn ?? '—',
      userFullNameAr: this.summary?.modification?.creationUser?.fullNameAr ?? '—',
      userFullNameEn: this.summary?.modification?.creationUser?.fullNameEn ?? '—',
      statusNameAr: this.summary?.modification?.applicationInbox?.statusNameAr ?? '—',
      statusNameEn: this.summary?.modification?.applicationInbox?.statusNameEn ?? '—',
      inboxCreationDate: this.summary?.modification?.applicationInbox?.creationDate ?? '—',
      employeeNameAr: this.summary?.modification?.applicationInbox?.employeeNameAr ?? '_',
      employeeNameEn: this.summary?.modification?.applicationInbox?.employeeNameEn ?? '_',
      fkCompanyId: this.summary?.modification?.applicationInbox?.fkCompanyId ?? 0,
      entityTypeId: this.summary?.modification?.applicationInbox?.entityTypeId ?? 0,
      entityAr: this.summary?.modification?.entityNameAr ?? '_',
      entityEn: this.summary?.modification?.entityNameEn ?? '_',
      managerLicenceNameAr:
        this.summary?.modification?.applicationInbox?.managerLicenceNameAr ?? '_',
      managerLicenceNameEn:
        this.summary?.modification?.applicationInbox?.managerLicenceNameEn ?? '_',
      generalManagerNameAr:
        this.summary?.modification?.applicationInbox?.generalManagerNameAr ?? '_',
      generalManagerNameEn:
        this.summary?.modification?.applicationInbox?.generalManagerNameEn ?? '_',
      statusId: this.summary?.modification?.applicationInbox?.fkStatusId ?? 0,
      fkLinkedAccountId: this.summary?.modification?.applicationInbox?.fkLinkedAccountId ?? 0,
      serviceId: this.summary?.modification?.applicationInbox?.fkServiceId ?? 0,
      requestNumber: this.summary?.modification?.applicationInbox?.requestNumber ?? '—',
      fkStatusId: this.summary?.modification?.applicationInbox?.fkStatusId ?? 0,
      licenseDocId: this.summary?.modification?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.summary?.modification?.applicationInbox?.licenseDocIdEn,
    };
  }
}
