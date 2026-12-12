import { Component, inject, OnInit } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  FormControl,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { DatePicker } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import { ValidationMessagesComponent } from '../../../../../../../shared/validation-message/validation-message.component';
import { InformativeDateModel } from '@/models/features/exhibition/informative-modification/informative-date-model';
import {
  convertDate,
  dateAfterValidator,
  formatDateToUtcMidnightISO,
} from '@/utils/general-helper';
import { InformativeModification } from '@/models/features/exhibition/informative-modification/informative-modifiction';
import { InformativeModificationService } from '@/services/features/exhibition/informative-modification/informative-modification.service';

@Component({
  selector: 'app-edit-date-modal',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    DatePicker,
    FormsModule,
    TableModule,
    TranslateModule,
    ValidationMessagesComponent,
  ],
  templateUrl: './edit-date-modal.component.html',
  styleUrl: './edit-date-modal.component.scss',
})
// ...imports unchanged
export class EditDateModalComponent implements OnInit {
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly fb = inject(FormBuilder);
  private readonly modificationService = inject(InformativeModificationService);
  private readonly dialogRef = inject(MatDialogRef<EditDateModalComponent>);

  model!: InformativeDateModel; // original (DO NOT mutate)
  modificationModel!: InformativeModification; // wrapper
  form!: FormGroup;

  private readonly dateSettings = {
    daysBeforePickable: 7,
    maxDaysAfterStart: 7,
  };

  minStartDate!: Date;
  minEndDate!: Date;
  maxEndDate!: Date;

  modificationId!: number;
  isLoading: boolean = false;

  ngOnInit(): void {
    this.initializeComponent();
  }

  private initializeComponent(): void {
    if (!this.data?.model) {
      console.error('❌ No model provided to EditDateModal');
      this.createEmptyForm();
      return;
    }

    this.model = this.data.model;
    this.modificationModel = this.data.modificationModel;
    this.modificationId = this.data.modificationId;

    this.setMinStartDate();
    this.buildForm(); // build using derived Date values
    this.setupWatchers(); // same logic as EventDateComponent
    this.applyEndDateConstraintsOnLoad();
    this.performInitialHijriConversion();
  }

  // ---------------------------
  // Helpers (EventDate style)
  // ---------------------------

  private normalizeDate(date: Date): Date {
    // same idea as your EventDateComponent
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  }

  private toDate(value: any): Date | null {
    if (!value) return null;
    const d = value instanceof Date ? value : new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  private setMinStartDate(): void {
    const today = new Date();
    this.minStartDate = this.normalizeDate(
      new Date(
        today.getFullYear(),
        today.getMonth(),
        today.getDate() + this.dateSettings.daysBeforePickable
      )
    );
  }

  // ---------------------------
  // Form
  // ---------------------------

  private buildForm(): void {
    const issue = this.toDate(this.model?.issueDateGregorian);
    const due = this.toDate(this.model?.dueDateGregorian);

    this.form = this.fb.group(
      {
        issueDateGregorian: [issue, [Validators.required]],
        dueDateGregorian: [due, [Validators.required]],

        issueDateHijri: [{ value: issue ? convertDate(issue, 'g', 'h') : '', disabled: true }],
        dueDateHijri: [{ value: due ? convertDate(due, 'g', 'h') : '', disabled: true }],

        timeFrom: [this.convertTimeStringToDate(this.model?.timeFrom), [Validators.required]],
        timeTo: [this.convertTimeStringToDate(this.model?.timeTo), [Validators.required]],
      },
      { validators: [dateAfterValidator('issueDateGregorian', 'dueDateGregorian')] }
    );

    // initialize constraints based on initial value
    this.syncDateConstraints();
  }

  private createEmptyForm(): void {
    this.form = this.fb.group({
      issueDateGregorian: [null, [Validators.required]],
      dueDateGregorian: [null, [Validators.required]],
      issueDateHijri: [{ value: '', disabled: true }],
      dueDateHijri: [{ value: '', disabled: true }],
      timeFrom: [null, [Validators.required]],
      timeTo: [null, [Validators.required]],
    });
  }

  // ---------------------------
  // Watchers (EventDate logic)
  // ---------------------------

  private setupWatchers(): void {
    if (!this.form) return;
    if ((this.form as any)._watchersInitialized) return;
    (this.form as any)._watchersInitialized = true;

    this.form.get('issueDateGregorian')?.valueChanges.subscribe((value: Date | null) => {
      if (!value) return;

      this.syncDateConstraints();

      this.form.get('issueDateHijri')?.setValue(convertDate(value, 'g', 'h'), { emitEvent: false });
    });

    this.form.get('dueDateGregorian')?.valueChanges.subscribe((value: Date | null) => {
      if (!value) return;

      this.form.get('dueDateHijri')?.setValue(convertDate(value, 'g', 'h'), { emitEvent: false });
    });
  }

  private syncDateConstraints(): void {
    const rawIssue = this.form.get('issueDateGregorian')?.value;
    const issue = rawIssue ? this.normalizeDate(new Date(rawIssue)) : null;

    if (issue) {
      this.minEndDate = new Date(issue.getFullYear(), issue.getMonth(), issue.getDate());
      this.maxEndDate = new Date(
        issue.getFullYear(),
        issue.getMonth(),
        issue.getDate() + this.dateSettings.maxDaysAfterStart - 1
      );
    } else {
      this.minEndDate = new Date(this.minStartDate);
      this.maxEndDate = new Date(
        this.minStartDate.getFullYear(),
        this.minStartDate.getMonth(),
        this.minStartDate.getDate() + this.dateSettings.maxDaysAfterStart - 1
      );
    }

    const rawDue = this.form.get('dueDateGregorian')?.value;
    const due = rawDue ? this.normalizeDate(new Date(rawDue)) : null;

    if (due && (due < this.minEndDate || due > this.maxEndDate)) {
      this.form.get('dueDateGregorian')?.setValue(null, { emitEvent: false });
    }
  }

  private applyEndDateConstraintsOnLoad(): void {
    this.syncDateConstraints(); // reuse same logic
  }

  private performInitialHijriConversion(): void {
    const issue = this.form.get('issueDateGregorian')?.value;
    const due = this.form.get('dueDateGregorian')?.value;

    this.form.patchValue(
      {
        issueDateHijri: issue ? convertDate(issue, 'g', 'h') : '',
        dueDateHijri: due ? convertDate(due, 'g', 'h') : '',
      },
      { emitEvent: false }
    );
  }

  // ---------------------------
  // Time utils (unchanged)
  // ---------------------------

  private convertTimeStringToDate(time: string | Date | null | undefined): Date | null {
    if (!time) return null;
    if (time instanceof Date) return time;

    const parts = time.split(':').map((x) => Number(x));
    const date = new Date();
    const [hours = 0, minutes = 0, seconds = 0] = parts;

    date.setHours(hours);
    date.setMinutes(minutes);
    date.setSeconds(seconds);

    return date;
  }

  private convertDateToTimeString(date: Date | null): string | null {
    if (!date || !(date instanceof Date)) return null;

    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');

    return `${hours}:${minutes}:${seconds}`;
  }

  // ---------------------------
  // Save (keep as you requested)
  // ---------------------------
  save(): void {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading = true;

    const requestNumber = this.modificationModel?.informativeModificationModel?.requestNumber;
    if (!requestNumber) {
      console.error('❌ Request number is missing');
      this.isLoading = false;
      return;
    }

    // ✅ This is now a REAL InformativeDateModel instance (has buildForm, etc.)
    const informativeDateModel = this.prepareModelForSave();

    this.modificationService.updateDate(requestNumber, informativeDateModel).subscribe({
      next: () => {
        if (this.modificationModel?.informativeModificationModel) {
          // ✅ keep the same instance pattern if your UI relies on class methods
          const current = this.modificationModel.informativeModificationModel.informativeDateModel;

          if (current) {
            Object.assign(current, informativeDateModel);
          } else {
            // ensure it's a class instance (not plain object)
            this.modificationModel.informativeModificationModel.informativeDateModel =
              Object.assign(new InformativeDateModel(), informativeDateModel);
          }
        }

        this.isLoading = false;

        this.dialogRef.close({
          success: true,
          requestNumber,
          informativeDateModel,
          updatedModel: this.modificationModel,
        });
      },
      error: (error) => {
        console.error('❌ Update failed:', error);
        this.isLoading = false;
      },
    });
  }

  private prepareModelForSave(): InformativeDateModel {
    const formValue = this.form.value;

    // ✅ Create an actual class instance
    const updated = new InformativeDateModel();

    // ✅ Optionally copy existing model values first (if you want to preserve extra fields)
    if (this.model) {
      Object.assign(updated, this.model);
    }

    // ✅ Assign the updated fields
    updated.issueDateGregorian = formatDateToUtcMidnightISO(formValue.issueDateGregorian) as any;
    updated.dueDateGregorian = formatDateToUtcMidnightISO(formValue.dueDateGregorian) as any;

    // If your InformativeDateModel has TimeOnly-like string fields, keep these as strings
    updated.timeFrom = this.convertDateToTimeString(formValue.timeFrom) as any;
    updated.timeTo = this.convertDateToTimeString(formValue.timeTo) as any;

    return updated;
  }

  cancel(): void {
    this.dialogRef.close();
  }

  getControl<T = any>(name: string): FormControl<T> {
    return this.form.get(name) as FormControl<T>;
  }
}
