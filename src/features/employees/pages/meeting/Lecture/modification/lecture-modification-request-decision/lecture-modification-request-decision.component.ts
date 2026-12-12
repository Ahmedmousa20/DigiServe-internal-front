import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import { DICISION_ENUM } from '@/enums/Decision ';
import { NoteTemplate } from '@/models/shared/NoteTemplate ';
import { ReplyMessage } from '@/models/shared/ReplyMessage ';
import { NoteTemplateService } from '@/models/shared/Services/note-template.Service';
import { TakeDecisionService } from '@/models/shared/Services/take-decision.service ';
import { TakeDecision } from '@/models/shared/TakeDecision ';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { EditNameModalComponent } from '../../../shared-meeting-component/edit-name-modal/edit-name-modal.component';
import { UserDeatilsModalComponent } from '../../../shared-meeting-component/user-deatils-modal/user-deatils-modal.component';
import { convertDate, formatDateToISO, resolveStatusStyle } from '@/utils/general-helper';
import { TranslateModule } from '@ngx-translate/core';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TabsModule } from 'primeng/tabs';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule, DatePipe } from '@angular/common';
import { FileUploadComponent } from '../../../../../../../shared/file-upload';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { LectureModificationSummaryReadModel } from '@/models/services/lecture/modification/lecture-modification-summary-read-model';
import { UpdateLectureModification } from '@/models/services/lecture/modification/update-lecture-modification-model';
import { EditRequestNotesModalComponent } from '../../../workshop/workshop-modification/modals/edit-request-notes-modal/edit-request-notes-modal.component';
import { LectureModificationSummaryService } from '@/services/Services/meetings/lecture/lecture-modification-summary.service';
import { updateInternalEmployee } from '@/models/services/workshops/new/updateInternalEmployee';
import { AlertService } from '@/services/shared/alert.service';
import { EditLectureDateModalComponent } from '../edit-date-modal/edit-lecture-date-modal.component';
import { LatestRequestDecisionsComponent } from '@/features/employees/pages/exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { MeetingModificationTitleComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-title/meeting-modification-title.component';
import { MeetingModificationEditReasonTypeComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-edit-reason-type/meeting-modification-edit-reason-type.component';
import { MettingModificationDateComponent } from '../../../shared-meeting-component/modification-preview-accordions/metting-modification-date/metting-modification-date.component';
import { MettingModificationPlaceComponent } from '../../../shared-meeting-component/modification-preview-accordions/metting-modification-place/metting-modification-place.component';
import { MeetingModificationTermsApprovalComponent } from '../../../shared-meeting-component/modification-preview-accordions/meeting-modification-terms-approval/meeting-modification-terms-approval.component';
import { PillPaymentTabComponent } from '../../../shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionLogTabComponent } from '../../../shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { Subject, takeUntil } from 'rxjs';
import { EditDateModalComponent } from '../../new/edit-date-modal/edit-date-modal.component';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../../shared-meeting-component/request-info/request-info.component';

@Component({
  selector: 'app-lecture-modification-request-decision',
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
    LatestRequestDecisionsComponent,
    MeetingModificationTitleComponent,
    MeetingModificationEditReasonTypeComponent,
    MettingModificationDateComponent,
    MettingModificationPlaceComponent,
    MeetingModificationTermsApprovalComponent,
    PillPaymentTabComponent,
    DecisionLogTabComponent,
    RequestInfoComponent,
  ],
  templateUrl: './lecture-modification-request-decision.component.html',
  styleUrl: './lecture-modification-request-decision.component.scss',
})
export class lectureModificationRequestDecisionComponent {
  // #region DI
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  private readonly noteTemplateService = inject(NoteTemplateService);
  private readonly takeDecisionService = inject(TakeDecisionService);
  private readonly LectureModificationSummaryService = inject(LectureModificationSummaryService);
  readonly langService = inject(LanguageService);
  alertService = inject(AlertService);

  // #endregion

  // #region UI State
  tabValue: string = '0';
  updatedData: updateInternalEmployee = new updateInternalEmployee();

  items: MenuItem[] | undefined;

  readonly dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };

  isDecisionSectionVisible: boolean = true;
  // #endregion

  // #region Data Models
  summary!: LectureModificationSummaryReadModel;
  summaryForm!: FormGroup;
  updateLectureModification!: UpdateLectureModification;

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
  private destroy$ = new Subject<void>();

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

  formatAsTime(value?: number | string | Date | null): string {
    if (value == null || value === '') return '-';

    // 1) number => treat as minutes
    if (typeof value === 'number') {
      const totalMinutes = Math.max(0, Math.floor(value));
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    }

    // 2) Date => HH:mm
    if (value instanceof Date) {
      const h = value.getHours().toString().padStart(2, '0');
      const m = value.getMinutes().toString().padStart(2, '0');
      return `${h}:${m}`;
    }

    // 3) string => "HH:mm:ss" / "HH:mm" / "HH:mm:ss.ffff" => HH:mm
    const clean = value.split('.')[0]; // remove fractional seconds if any
    const parts = clean.split(':');
    if (parts.length >= 2) {
      const hh = parts[0]?.padStart(2, '0') ?? '00';
      const mm = parts[1]?.padStart(2, '0') ?? '00';
      return `${hh}:${mm}`;
    }

    return value; // fallback
  }

  // #region Init Helpers
  private initBreadcrumb() {
    this.items = [{ label: 'WORKSHOP_MOD.PAGE_TITLE' }];
  }
  dateGeorgian: any;
  LectureDateHigri: any;
  private loadSummaryFromResolver() {
    this.summary = this.route.snapshot.data['lecture']
      .lectureModification as LectureModificationSummaryReadModel;

    this.dateGeorgian = this.summary?.modification?.lectureDate;
    if (this.dateGeorgian) {
      this.LectureDateHigri = convertDate(this.dateGeorgian, 'g', 'h');
    }

    this.applicationInbox = this.summary?.modification?.applicationInbox ?? null;

    console.log('LectureModificationSummary', this.summary);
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

    // const dialogModel = Object.assign(new UpdateLectureModification(), {
    //   id: this.summary.id,
    //   requestNumber: this.summary.modification.requestNumber,
    //   nameAr: mod.nameAr,
    //   nameEn: mod.nameEn,
    //   shortName: mod.shortName,
    //   issueAppointment: mod.issueAppointment,
    //   dueAppointment: mod.dueAppointment,
    //   // lectureDate: mod.lectureDate,
    //   lectureDate: this.summary.modification.lectureDate,
    // });

    const oldData: any = {
      issueDateGregorian: mod.issueDateGregorian,
      issueDateHijri: mod.issueDateHijri,
      dueAppointment: mod.dueAppointment,
      issueAppointment: mod.issueAppointment,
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

    // this.dialog
    //   .open(EditLectureDateModalComponent, { ...this.dialogSize, data: oldData })
    //   .afterClosed()
    //   .subscribe((updated: UpdateLectureModification | null) => {
    //     if (!updated) return;
    //     this.summary.modification.nameAr = updated.nameAr;
    //     this.summary.modification.nameEn = updated.nameEn;
    //     this.summary.modification.shortName = updated.shortName;

    //     this.summary.modification.issueAppointment = updated.issueAppointment as any;
    //     this.summary.modification.dueAppointment = updated.dueAppointment as any;
    //     this.summary.modification.lectureDate = updated.lectureDate as any;
    //     this.afterSave();
    //   });
  }

  changeNameDialog(): void {
    const mod = this.summary?.modification;
    if (!mod) return;

    const dialogModel = Object.assign(new UpdateLectureModification(), {
      id: this.summary.id,
      nameAr: mod.nameAr,
      nameEn: mod.nameEn,
      shortName: mod.shortName,
    });

    this.dialog
      .open(EditNameModalComponent, {
        ...this.dialogSize,
        data: dialogModel,
      })
      .afterClosed()
      .subscribe((updated: UpdateLectureModification | null) => {
        if (!updated) return;

        this.updatedData.nameModel = updated;
        this.submitData();
      });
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

  navigateToOriginalLecture(): void {
    if (this.summary?.requestNumber) {
      this.router.navigate(['/lecture-request-decision', this.summary.requestNumber]);
    }
  }
  submitData() {
    delete (this.updatedData as any).$$__service_name__$$;
    this.updatedData.requestNumber = this.summary.modification.requestNumber;

    this.LectureModificationSummaryService.updateInternalEmployee(this.updatedData).subscribe({
      next: (res) => {
        debugger;
        if (this.updatedData.nameModel) {
          this.summary.modification.nameAr = this.updatedData.nameModel.nameAr ?? '';
          this.summary.modification.nameEn = this.updatedData.nameModel.nameEn ?? '';
          this.summary.modification.shortName = this.updatedData.nameModel.shortName ?? '';
        }
        if (this.updatedData.dateModel) {
          this.summary.modification.issueAppointment =
            this.updatedData.dateModel?.issueAppointment ?? null;
          this.summary.modification.dueAppointment =
            this.updatedData.dateModel?.dueAppointment ?? null;
          this.summary.modification.issueDateGregorian =
            this.updatedData.dateModel?.issueDateGregorian ?? null;
          this.summary.modification.issueDateHijri =
            this.updatedData.dateModel?.issueDateHijri ?? null;
        }
        this.afterSave();
      },
    });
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
