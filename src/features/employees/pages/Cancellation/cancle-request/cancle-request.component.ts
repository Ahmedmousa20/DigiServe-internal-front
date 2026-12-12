import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { AccordionModule } from 'primeng/accordion';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { TranslateModule } from '@ngx-translate/core';

import { UserDeatilsModalComponent } from '../../meeting/shared-meeting-component/user-deatils-modal/user-deatils-modal.component';
import { EditRequestNotesModalComponent } from '../../meeting/workshop/workshop-modification/modals/edit-request-notes-modal/edit-request-notes-modal.component';

import { EmployeeCancellationReadModel } from '@/models/services/Cancellation/ReadModels/employee-cancellation-read-model';
import { CancellationReadModel } from '@/models/services/Cancellation/ReadModels/cancellation-read-model';
import { CancellationBaseRequest } from '@/models/services/Cancellation/ReadModels/cancellation-base-request';

import { LanguageService } from '@/services/shared/language.service';

import { NoteTemplateService } from '@/models/shared/Services/note-template.Service';
import { TakeDecisionService } from '@/models/shared/Services/take-decision.service ';
import { DICISION_ENUM } from '@/enums/Decision ';
import { NoteTemplate } from '@/models/shared/NoteTemplate ';
import { TakeDecision } from '@/models/shared/TakeDecision ';
import { FileUploadComponent } from '../../../../../shared/file-upload';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { PickButtonComponent } from '../../shared-buttons/pick-button/pick-button.component';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { PillPaymentTabComponent } from '../../meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionLogTabComponent } from '../../meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { resolveStatusStyle } from '@/utils/general-helper';
import { AttachmentOneFilePreviewComponent } from '../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { LANGUAGE_ENUM } from '@/enums/language-enum';

@Component({
  selector: 'app-cancle-request',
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
    MatDialogModule,
    // Shared component
    FileUploadComponent,
    // Utils
    CommonModule,
    DatePipe,
    // Forms
    FormsModule,
    ReactiveFormsModule,
    SharedDecisionSectionComponent,
    PickButtonComponent,
    DecisionLogTabComponent,
    PillPaymentTabComponent,
    AttachmentOneFilePreviewComponent,
    RouterLink,
  ],

  templateUrl: './cancle-request.component.html',
  styleUrl: './cancle-request.component.scss',
})
export class CancleRequestComponent {
  // DI
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  readonly langService = inject(LanguageService);
  private readonly noteTemplateService = inject(NoteTemplateService);
  private readonly takeDecisionService = inject(TakeDecisionService);
  private readonly router = inject(DynamicNavigationService);
  private permissionService = inject(InboxPermissionService);
  private cookieService = inject(CookieService);
  langServic = inject(LanguageService);

  // UI State
  tabValue = '0';
  items!: MenuItem[];
  isDecisionSectionVisible = true;

  // Data
  data!: EmployeeCancellationReadModel;
  cancellation!: CancellationReadModel;
  baseRequest!: CancellationBaseRequest;
  parentInbox!: ApplicationInboxRequest;
  inbox!: ApplicationInboxRequest;
  APPLICATION_STATUS_ENUM = APPLICATION_STATUS_ENUM;

  // Form
  workplanForm!: FormGroup;

  // Decision
  DecisionEnum = DICISION_ENUM;
  selectedDecision: DICISION_ENUM | null = null;
  upgradeToManager = false;
  internalMessage = '';
  externalMessage = '';
  noteTemplates: NoteTemplate[] = [];
  selectedTemplateContent: string | null = null;

  ngOnInit() {
    this.initBreadcrumb();
    this.loadFromResolver();
    this.initWorkplanForm();
    this.loadTemplates();
  }

  private initBreadcrumb() {
    this.items = [{ label: 'CANCELLATION.PAGE_TITLE' }];
  }

  private loadFromResolver() {
    this.data = this.route.snapshot.data['data'] as EmployeeCancellationReadModel;
    this.cancellation = (this.data as any).cancellationReadModel ?? (this.data as any).cancellation;
    this.baseRequest = (this.data as any).baseRequest ?? null;
    this.parentInbox = (this.data as any).parentInbox ?? null;
    this.inbox = (this.data as any).inbox ?? null;
    // Fallback support
    if (!this.cancellation && (this.data as any).cancellationReason !== undefined) {
      this.cancellation = this.data as any;
    }
    if (!this.baseRequest && (this.data as any).applicationNumber !== undefined) {
      this.baseRequest = this.data as any;
    }

    console.log(this.cancellation);
  }

  private initWorkplanForm() {
    this.workplanForm = this.fb.group({
      attachementUrl: [this.cancellation?.attachementUrl ? [this.cancellation.attachementUrl] : []],
    });
  }

  loadTemplates() {
    this.noteTemplateService.load().subscribe({
      next: (res) => (this.noteTemplates = res),
      error: console.error,
    });
  }

  onTemplateSelect(content: string) {
    this.internalMessage = content;
  }

  submitDecision() {
    if (!this.cancellation?.requestNumber) return;

    const payload: TakeDecision = {
      requestNumber: this.cancellation.requestNumber,
      decision: this.selectedDecision!,
      finalDecision: false,
      upgradeToManager: this.upgradeToManager,
      message: {
        id: 0,
        internalMessage: this.internalMessage,
        externalMessage: this.externalMessage,
      },
    };

    this.takeDecisionService.takeDecision(payload).subscribe({
      error: console.error,
    });
  }

  viewDetailsModal() {
    this.dialog.open(UserDeatilsModalComponent, {
      width: '100%',
      maxWidth: '1024px',
      data: this.cancellation.creationUser,
    });
  }

  viewNotesModal() {
    this.dialog.open(EditRequestNotesModalComponent as any, {
      width: '100%',
      maxWidth: '1024px',
    });
  }

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getLocalizedValueDynamic(item, baseProperty);
  }

  openMainRequest(): void {
    this.router.navigate(this.parentInbox);
  }

  canDecide(): boolean {
    return this.permissionService.canDecide(this.inbox, this.cookieService.getUserRole() ?? []);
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
    return resolveStatusStyle(statusId, this.APPLICATION_STATUS_ENUM, []);
  }

  showGeneralManager() {
    return this.cookieService.getUserRole().includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING);
  }
  showManager() {
    return (
      this.cookieService.getUserRole().includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING) ||
      this.cookieService.getUserRole().includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT)
    );
  }
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }
  isEnglish(): boolean {
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
  }
  getManagerName(): string {
    if (!this.inbox) return '-';
    return this.isEnglish()
      ? this.inbox.managerLicenceNameEn || '-'
      : this.inbox.managerLicenceNameAr || '-';
  }

  getGeneralManagerName(): string {
    if (!this.inbox) return '-';
    return this.isEnglish()
      ? this.inbox.generalManagerNameEn || '-'
      : this.inbox.generalManagerNameAr || '-';
  }
}
