import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { FileUploadComponent } from '../../../../../../shared/file-upload';
import { PickButtonComponent } from '../../../shared-buttons/pick-button/pick-button.component';
import { ActivatedRoute, Router } from '@angular/router';
import { LanguageService } from '@/services/shared/language.service';
import { NoteTemplateService } from '@/models/shared/Services/note-template.Service';
import { TakeDecisionService } from '@/models/shared/Services/take-decision.service ';
import { MenuItem } from 'primeng/api';
import { EmployeeCancellationReadModel } from '@/models/services/Cancellation/ReadModels/employee-cancellation-read-model';
import { CancellationReadModel } from '@/models/services/Cancellation/ReadModels/cancellation-read-model';
import { CancellationBaseRequest } from '@/models/services/Cancellation/ReadModels/cancellation-base-request';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { DICISION_ENUM } from '@/enums/Decision ';
import { NoteTemplate } from '@/models/shared/NoteTemplate ';
import { TakeDecision } from '@/models/shared/TakeDecision ';
import { UserDeatilsModalComponent } from '../../../meeting/shared-meeting-component/user-deatils-modal/user-deatils-modal.component';
import { EditRequestNotesModalComponent } from '../../../meeting/workshop/workshop-modification/modals/edit-request-notes-modal/edit-request-notes-modal.component';

@Component({
  selector: 'app-gathering-cancel-request',
  templateUrl: './gathering-cancel-request.component.html',
  styleUrls: ['./gathering-cancel-request.component.css'],
   imports: [
    // UI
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
  ],
})
export class GatheringCancelRequestComponent implements OnInit {

   // DI
  private readonly route = inject(ActivatedRoute);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);
  readonly langService = inject(LanguageService);
  private readonly noteTemplateService = inject(NoteTemplateService);
  private readonly takeDecisionService = inject(TakeDecisionService);
  private readonly router = inject(Router);
  // UI State
  tabValue = '0';
  items!: MenuItem[];
  isDecisionSectionVisible = true;

  // Data
  data!: EmployeeCancellationReadModel;
  cancellation!: CancellationReadModel;
  baseRequest!: CancellationBaseRequest;
  inbox!: ApplicationInboxRequest;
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
    this.inbox = (this.data as any).inbox ?? null;
    // Fallback support
    if (!this.cancellation && (this.data as any).cancellationReason !== undefined) {
      this.cancellation = this.data as any;
    }
    if (!this.baseRequest && (this.data as any).applicationNumber !== undefined) {
      this.baseRequest = this.data as any;
    }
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
      data: {
        applicantNameAr: this.cancellation?.applicantNameAr ?? null,
        applicantName: this.cancellation?.applicantName ?? null,
        applicantSSN: this.cancellation?.applicantNationalId ?? null,
        applicantNationalityAr: this.cancellation?.applicantNationalityAr ?? null,
        applicantNationality: this.cancellation?.applicantNationality ?? null,
        applicantBirthDate: this.cancellation?.applicantBirthDate
          ? new Date(this.cancellation.applicantBirthDate as any)
          : null,
        applicantGenderAr: this.cancellation?.applicantGenderAr ?? null,
        applicantGender: this.cancellation?.applicantGender ?? null,
        EducationLevelAr: this.cancellation?.applicantEducationLevelAr ?? null,
        EducationLevel: this.cancellation?.applicantEducationLevel ?? null,
        regionAr: this.cancellation?.applicantRegionAr ?? null,
        region: this.cancellation?.applicantRegion ?? null,
        cityAr: this.cancellation?.applicantCityAr ?? null,
        city: this.cancellation?.applicantCity ?? null,
        phoneNumber: this.cancellation?.applicantPhoneNumber ?? null,
        email: this.cancellation?.applicantEmail ?? null,
      },
    });
  }

  viewNotesModal() {
    this.dialog.open(EditRequestNotesModalComponent as any, {
      width: '100%',
      maxWidth: '1024px',
    });
  }

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getArAndEnProperty(item, baseProperty);
  }

  navigateToOriginalWorkshop(): void {
    if (this.baseRequest?.requestNumber) {
      this.router.navigate(['/gathering-request-decision', this.baseRequest.requestNumber]);
    }
  }
}
