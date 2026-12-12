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
import { UpdateMeetingModification } from '@/models/services/workshops/modification/writeModels/update-workshop-modification-model';

@Component({
  selector: 'app-edit-date-modal',
  standalone: true,
  imports: [ReactiveFormsModule, DatePicker, FormsModule, TableModule, TranslateModule],
  templateUrl: './edit-date-modal.component.html',
  styleUrl: './edit-date-modal.component.scss',
})
export class EditDateModalComponent extends BasePopupComponent<UpdateMeetingModification> {
  override model!: UpdateMeetingModification;
  override form!: FormGroup;
  showDetails = false;
  attendance: any[] = [];
  private readonly fb = inject(FormBuilder);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: UpdateMeetingModification,
    public override dialogRef: MatDialogRef<EditDateModalComponent>
  ) {
    super();
  }

  override initPopup(): void {
    this.model = this.data;
  }

  override buildForm(): void {
    const formControls = this.model.buildForm();

    this.form = this.fb.group({
      ...formControls,

      nameAr: [this.model.nameAr ?? '', Validators.required],
      nameEn: [this.model.nameEn ?? '', Validators.required],
      shortName: [this.model.shortName ?? '', Validators.required],

      issueDateGregorian: [this.parseDate(this.model.issueDateGregorian), Validators.required],
      dueDateGregorian: [this.parseDate(this.model.dueDateGregorian), Validators.required],

      issueDateHijri: [{ value: this.parseDate(this.model.issueDateHijri), disabled: true }],
      dueDateHijri: [{ value: this.parseDate(this.model.dueDateHijri), disabled: true }],

      issueAppointment: [
        timeOnlyStringToDate(this.model.issueAppointment as any),
        Validators.required,
      ],
      dueAppointment: [timeOnlyStringToDate(this.model.dueAppointment as any), Validators.required],
    });

    // ✅ shared model cross-field validation
    this.form.setValidators(this.model.formGroupValidators());
    this.form.updateValueAndValidity({ emitEvent: false });

    this.convertToHijri();
  }

  override beforeSave(): boolean {
    return this.form.valid;
  }

  override prepareModel(
    model: UpdateMeetingModification,
    form: FormGroup
  ): UpdateMeetingModification | Observable<UpdateMeetingModification> {
    const updated = new UpdateMeetingModification().clone<UpdateMeetingModification>(model);
    Object.assign(updated, form.getRawValue());
    return updated;
  }

  override saveFail(_error: Error): void {}

  // ✅ DO NOT call service — just close with updated model
  override afterSave(updatedModel: UpdateMeetingModification, dialogRef: MatDialogRef<any, any>) {
  }

  saveDate(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const raw = this.form.getRawValue();
    const toApiTime = (d: Date | null | undefined) => dateToTimeOnlyString(d) ?? null;

    const payload = Object.assign(new UpdateMeetingModification(), {
      ...this.model,
      ...raw,

      issueAppointment: toApiTime(raw.issueAppointment),
      dueAppointment: toApiTime(raw.dueAppointment),
      issueDateGregorian: formatDateToISO(raw.issueDateGregorian),
      dueDateGregorian: formatDateToISO(raw.dueDateGregorian),
      issueDateHijri: raw.issueDateGregorian
        ? convertDate(raw.issueDateGregorian, 'g', 'h')
        : this.model.issueDateHijri,
      dueDateHijri: raw.dueDateGregorian
        ? convertDate(raw.dueDateGregorian, 'g', 'h')
        : this.model.dueDateHijri,
    });

    this.dialogRef.close(payload);
  }

  private parseDate(value: any): Date | null {
    if (!value) return null;
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  private convertToHijri(): void {
    this.form.get('issueDateGregorian')?.valueChanges.subscribe((value: Date | null) => {
      if (!value) return;
      const hijri = convertDate(value, 'g', 'h');
      this.form.get('issueDateHijri')?.setValue(this.parseDate(hijri), { emitEvent: false });
    });

    this.form.get('dueDateGregorian')?.valueChanges.subscribe((value: Date | null) => {
      if (!value) return;
      const hijri = convertDate(value, 'g', 'h');
      this.form.get('dueDateHijri')?.setValue(this.parseDate(hijri), { emitEvent: false });
    });

    // initial patch
    this.form.patchValue(
      {
        issueDateHijri: this.model?.issueDateGregorian
          ? this.parseDate(convertDate(new Date(this.model.issueDateGregorian as any), 'g', 'h'))
          : null,

        dueDateHijri: this.model?.dueDateGregorian
          ? this.parseDate(convertDate(new Date(this.model.dueDateGregorian as any), 'g', 'h'))
          : null,
      },
      { emitEvent: false }
    );
  }
}
