// #region Imports
import { Component, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { DatePicker } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { convertDate, timeOnlyStringToDate, dateToTimeOnlyString, formatDateToISO } from '@/utils/general-helper';
import { UpdateLectureModification } from '@/models/services/lecture/modification/update-lecture-modification-model';
import { LectureModificationUpdateService } from '@/services/Services/meetings/lecture/lecture-modification-update.service';
// #endregion

// ✅ Request model مطابق للـ C# record: UpdateLectureModificationModel(...)
export interface UpdateInternalLectureModificationRequest {
  requestNumber: string;
  dateModel?: UpdateInternalLectureModificationRequest | null;
  nameModel?: null;
}

export interface UpdateInternalLectureModificationRequest {
  requestNumber: string;
  dateModel?: UpdateInternalLectureModificationRequest | null;
  nameModel?: null;
}

export interface MeetingRequestModificationDateModelRequest {
  issueAppointment?: string | null; // "HH:mm:ss"
  dueAppointment?: string | null; // "HH:mm:ss"
  lectureDate?: string | null; // ISO string
  bookingAttachmentDocId: string; // required
  productOwnershipDocId: string; // required
}

export interface MeetingRequestModificationDateModel {
  lectureDate?: string | null; // ISO string
  issueAppointment?: string | null; // "HH:mm:ss"
  dueAppointment?: string | null; // "HH:mm:ss"
  lectureDateHijri?: string | null; // Hijri date string (لو الـ BE بيستقبلها)
}

@Component({
  selector: 'app-edit-date-modal',
  standalone: true,
  imports: [ReactiveFormsModule, DatePicker, FormsModule, TableModule, TranslateModule],
  templateUrl: './edit-lecture-date-modal.component.html',
  styleUrl: './edit-lecture-date-modal.component.scss',
})
export class EditLectureDateModalComponent extends BasePopupComponent<UpdateLectureModification> {
  // #region BasePopup Overrides
  override model!: UpdateLectureModification;
  override form!: FormGroup;
  // #endregion

  // #region UI State
  showDetails: boolean = false;
  attendance: any[] = [];
  // #endregion

  // #region DI
  private readonly fb = inject(FormBuilder);
  private readonly updateService = inject(LectureModificationUpdateService);
  // #endregion

  // #region Ctor
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: UpdateLectureModification,
    public override dialogRef: MatDialogRef<EditLectureDateModalComponent>
  ) {
    super();
  }
  // #endregion

  // #region Lifecycle (BasePopupComponent)
  override initPopup(): void {
    this.model = this.data;
  }

  override buildForm(): void {
    const formControls = this.model.buildForm();

    this.form = this.fb.group({
      ...formControls,

      nameAr: [this.model.nameAr ?? '', Validators.required],
      nameEn: [this.model.nameEn ?? '', Validators.required],
      shortName: [this.model.shortName ?? ''],

      // date
      lectureDate: [this.model.lectureDate ? this.parseDate(this.model.lectureDate) : null],

      // time only -> Date object for UI
      issueAppointment: [timeOnlyStringToDate(this.model.issueAppointment as any)],
      dueAppointment: [timeOnlyStringToDate(this.model.dueAppointment as any)],

      // لو عندك field في الـ template اسمه lectureDateHijri
      lectureDateHijri: [
        this.model.lectureDate ? convertDate(new Date(this.model.lectureDate), 'g', 'h') : '',
      ],
    });

    this.form.setValidators(this.model.formGroupValidators());
    this.form.updateValueAndValidity({ emitEvent: false });

    this.convertToHijri();
  }

  override beforeSave(): boolean {
    return this.form.valid;
  }

  override prepareModel(
    model: UpdateLectureModification,
    form: FormGroup
  ): UpdateLectureModification | Observable<UpdateLectureModification> {
    const updated = new UpdateLectureModification().clone<UpdateLectureModification>(model);
    Object.assign(updated, form.getRawValue());
    return updated;
  }

  override saveFail(_error: Error): void {}

  override afterSave(_updated: UpdateLectureModification, dialogRef: MatDialogRef<any, any>) {
    this.doUpdateAndClose(dialogRef);
  }
  // #endregion

  // #region Actions (if you use manual button instead of BasePopup save)
  saveDate(): void {
    if (this.form.invalid) return;
    this.doUpdateAndClose(this.dialogRef);
  }
  // #endregion

  // #region Core Update Logic
  private doUpdateAndClose(dialogRef: MatDialogRef<any, any>) {
    const raw = this.form.getRawValue();

    const toApiTime = (d: Date | null | undefined) => dateToTimeOnlyString(d) ?? null;

    const updated = { ...this.model, ...raw } as UpdateLectureModification;

    const body = {
      requestNumber: this.model.requestNumber,
      dateModel: {
        issueAppointment: dateToTimeOnlyString(raw.issueAppointment),
        dueAppointment: dateToTimeOnlyString(raw.dueAppointment),
        issueDateGregorian: formatDateToISO(raw.lectureDate),
        issueDateHijri: raw.lectureDate
          ? new Date(convertDate(raw.lectureDate, 'g', 'h'))
          : '',
      },
      nameModel: null,
    };

    console.log('UpdateLectureModificationRequest body =>', body);

    this.updateService.updateLectureModificationDate(body).subscribe({
      next: () => {
        dialogRef.close(updated);
      },
      error: (err) => {
        console.error('UpdateLectureModificationRequest error =>', err);
      },
    });
  }
  // #endregion

  // #region Date Helpers
  parseDate(value: any): Date | null {
    if (!value) return null;
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }
  private patchHijriFromModel(): void {
    this.form.patchValue(
      {
        lectureDateHijri: this.model?.lectureDate
          ? convertDate(new Date(this.model.lectureDate), 'g', 'h')
          : '',
      },
      { emitEvent: false }
    );
  }

  convertToHijri(): void {
    this.form.get('lectureDate')?.valueChanges.subscribe((value: Date | null) => {
      if (!value) return;
      this.form
        .get('lectureDateHijri')
        ?.setValue(convertDate(value, 'g', 'h'), { emitEvent: false });
    });

    this.patchHijriFromModel();
  }
  // #endregion

  // #endregion
}
