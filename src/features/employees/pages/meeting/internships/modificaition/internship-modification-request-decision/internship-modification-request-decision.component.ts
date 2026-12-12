import { FileUploadComponent } from './../../../../../../../shared/file-upload/file-upload.component';
import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import { InternshipModificationService } from './../../../../../../../services/Services/meetings/internships/modification/internship-modification.service';
// #region Imports
import { Component, inject, ViewChild } from '@angular/core';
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
import { UserDeatilsModalComponent } from '../../../shared-meeting-component/user-deatils-modal/user-deatils-modal.component';

// Models / services / enums / utils
import { UpdateMeetingModification } from '@/models/services/workshops/modification/writeModels/update-workshop-modification-model';

import { NoteTemplateService } from '@/models/shared/Services/note-template.Service';
import { TakeDecisionService } from '@/models/shared/Services/take-decision.service ';

import { NoteTemplate } from '@/models/shared/NoteTemplate ';
import { ReplyMessage } from '@/models/shared/ReplyMessage ';
import { TakeDecision } from '@/models/shared/TakeDecision ';

import { DICISION_ENUM } from '@/enums/Decision ';
import { LanguageService } from '@/services/shared/language.service';

import { resolveStatusStyle, convertDate, formatDateToISO } from '@/utils/general-helper';
import { EditEventDateComponent } from '../../../../exhibition/introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { CookieService } from '@/services/shared/cookie.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { EditRequestNotesModalComponent } from '../../../workshop/workshop-modification/modals/edit-request-notes-modal/edit-request-notes-modal.component';
import { InternshipModificationSummaryReadModel } from '@/models/services/internships/modification/read-models/internship-modification-summary-read-model.ts';
import { AlertService } from '@/services/shared/alert.service';
import { Subject, takeUntil } from 'rxjs';
import { DecisionLogTabComponent } from '../../../shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { PillPaymentTabComponent } from '../../../shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { EditInternshipNameModalComponent } from '../edit-name-modal/edit-internship-name-modal.component';
import {
  UPDATE_MODAL_TYPE,
  UpdateServiceModel,
} from '@/models/shared/write-models/update/update-model';
import { FileUploadItem } from '../../../../../../../shared/file-upload';
import { Time12hPipe } from '@/pipes/appointment-12h.pipe';
import { DecisionAndAgreementComponent } from '../../../shared-meeting-component/decision-and-agreement/decision-and-agreement.component';
import { MeetingRequestApprovalModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { LatestRequestDecisionsComponent } from '@/features/employees/pages/exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { MeetingModificationTitleComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-title/meeting-modification-title.component';
import { MeetingModificationEditReasonTypeComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-edit-reason-type/meeting-modification-edit-reason-type.component';
import { MettingModificationDateComponent } from '../../../shared-meeting-component/modification-preview-accordions/metting-modification-date/metting-modification-date.component';
import { MettingModificationPlaceComponent } from '../../../shared-meeting-component/modification-preview-accordions/metting-modification-place/metting-modification-place.component';
import { MeetingModificationTermsApprovalComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-terms-approval/meeting-modification-terms-approval.component';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../../shared-meeting-component/request-info/request-info.component';
// #endregion

@Component({
  selector: 'app-internship-modification-request-decision',
  standalone: true,
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    TabsModule,
    SelectModule,
    DatePickerModule,
    InputTextModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    DatePipe,
    SharedDecisionSectionComponent,
    DecisionLogTabComponent,
    PillPaymentTabComponent,
    FileUploadComponent,
    Time12hPipe,
    DecisionAndAgreementComponent,
    LatestRequestDecisionsComponent,
    MeetingModificationTitleComponent,
    MeetingModificationEditReasonTypeComponent,
    MettingModificationDateComponent,
    MettingModificationPlaceComponent,
    MeetingModificationTermsApprovalComponent,
    RequestInfoComponent,
  ],
  templateUrl: './internship-modification-request-decision.component.html',
  styleUrl: './internship-modification-request-decision.component.scss',
})
export class InternshipModificationRequestDecisionComponent {
  // #region DI
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  private readonly noteTemplateService = inject(NoteTemplateService);
  private readonly takeDecisionService = inject(TakeDecisionService);
  readonly langService = inject(LanguageService);
  private readonly alertService = inject(AlertService);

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
  summary!: InternshipModificationSummaryReadModel;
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

  applicationInbox: any = null;
  updatedData!: UpdateServiceModel;
  destroy$ = new Subject<void>();

  @ViewChild('generalEventPlanDocUploader') generalEventPlanDocUploader!: FileUploadComponent;
  generalEventPlanDocFile: FileUploadItem[] = [];

  @ViewChild('bookingAttachmentDocUploader') bookingAttachmentDocUploader!: FileUploadComponent;
  bookingAttachmentDocFile: FileUploadItem[] = [];

  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  internshipModificationService = inject(InternshipModificationService);
  userProfile: any;

  // #region Lifecycle
  ngOnInit() {
    this.initBreadcrumb();
    this.loadSummaryFromResolver();
    this.initForm();
    this.loadTemplates();
    this.userProfile = this.summary.modification?.creationUser;
  }

  ngAfterViewInit() {
    if (this.summary.modification.generalEventPlanDocId) {
      this.generalEventPlanDocUploader.loadExistingFiles([
        this.summary.modification.generalEventPlanDocId,
      ]);
    }

    if (this.summary.modification.bookingAttachmentDocId) {
      this.bookingAttachmentDocUploader.loadExistingFiles([
        this.summary.modification.bookingAttachmentDocId,
      ]);
    }
  }

  // #endregion

  // #region Init Helpers
  private initBreadcrumb() {
    this.items = [{ label: 'WORKSHOP_MOD.PAGE_TITLE' }];
  }

  private loadSummaryFromResolver() {
    this.summary = this.route.snapshot.data['data'];

    this.applicationInbox = this.summary?.modification?.applicationInbox ?? null;
  }

  private initForm() {
    if (this.summary) {
      console.log('Summary loaded:', this.summary);
    } else {
      console.error('No summary data available.');
    }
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

  openEditDateModal(): void {
    const mod = this.summary?.modification;
    if (!mod) return;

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
          serviceTypeId: SERVICE_TYPE_ENUM.INTERNSHIP,
        },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((result: any) => {
        if (!result) return;

        const payload = new UpdateServiceModel();
        payload.requestNumber = mod.requestNumber;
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

        this.internshipModificationService.updateInternalEmployee(payload).subscribe({
          next: () => {
            mod.issueDateGregorian = payload.dateModel!.issueDateGregorian as any;
            mod.dueDateGregorian = payload.dateModel!.dueDateGregorian as any;
            mod.issueAppointment = payload.dateModel!.issueAppointment as any;
            mod.dueAppointment = payload.dateModel!.dueAppointment as any;
            mod.issueDateHijri = payload.dateModel!.issueDateHijri as any;
            mod.dueDateHijri = payload.dateModel!.dueDateHijri as any;
            this.afterSave();
          },
        });
      });
  }

  changeNameDialog(): void {
    const mod = this.summary?.modification;
    const updateModel = new UpdateServiceModel().buildUpdateNameModel(
      UPDATE_MODAL_TYPE.INTERNSHIP_MODIFICATION,
      mod.requestNumber,
      mod.nameAr,
      mod.nameEn,
      mod.shortName
    );

    this.dialog
      .open(EditInternshipNameModalComponent, {
        ...this.dialogSize,
        data: updateModel,
      })
      .afterClosed()
      .subscribe((updated: UpdateServiceModel | null) => {
        if (!updated?.nameModel) return;
        this.summary.modification.nameAr = updated.nameModel.nameAr ?? '';
        this.summary.modification.nameEn = updated.nameModel.nameEn ?? '';
        this.summary.modification.shortName = updated.nameModel.shortName ?? '';
        this.afterSave();
      });
  }

  viewDetailsModal(): void {
    this.dialog.open(UserDeatilsModalComponent, {
      ...this.dialogSize,
      data: this.summary?.modification.creationUser,
    });
  }

  viewNotesModal() {
    const dialogRef = this.dialog.open(EditRequestNotesModalComponent as any, this.dialogSize);
    dialogRef.afterClosed().subscribe();
    this.dialog.open(EditInternshipNameModalComponent as any, this.dialogSize);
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

  navigateToOriginalInternship(): void {
    if (this.summary?.requestNumber) {
      this.router.navigate(['/internship-request-decision', this.summary.requestNumber]);
    }
  }

  get requestActionLogs() {
    return this.summary.modification?.requestActionLogs || [];
  }

  get invoice() {
    return this.summary?.baseRequest?.invoice?.[0];
  }
  get isDateChanged(): boolean {
    return this.summary.modification.isDateChanged;
  }
  get isPlaceChanged(): boolean {
    return this.summary.modification.isPlaceChanged;
  }
  get approvals(): MeetingRequestApprovalModel {
    return this.summary.modification.meetingRequestApprovalModel;
  }
  private afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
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
      licenseDocId: this.summary?.modification?.applicationInbox?.licenseDocId,
      licenseDocIdEn: this.summary?.modification?.applicationInbox?.licenseDocIdEn,
    };
  }
}
