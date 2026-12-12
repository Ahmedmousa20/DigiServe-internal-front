import { mode } from 'crypto-js';
import { Component, DebugElement, inject, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';

import { DatePicker } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { UPDATE_MODAL_TYPE, UpdateServiceModel } from '@/models/shared/write-models/update/update-model';
import { InternshipModificationService } from '@/services/Services/meetings/internships/modification/internship-modification.service';
import { convertDate, timeOnlyStringToDate, dateToTimeOnlyString, formatDateToISO } from '@/utils/general-helper';
import { InternshipService } from '@/services/Services/meetings/internships/new/internship.service';

@Component({
  selector: 'app-internship-edit-date-modal',
  standalone: true,
  imports: [ReactiveFormsModule, DatePicker, FormsModule, TableModule, TranslateModule],
  templateUrl: './edit-internship-date-modal.component.html',
  styleUrl: './edit-internship-date-modal.component.scss',
})
export class EditInternshipDateModalComponent extends BasePopupComponent<UpdateServiceModel> {
  override model!: UpdateServiceModel;
  override form!: FormGroup;

  showDetails = false;

  private readonly fb = inject(FormBuilder);
  private readonly internshipModificationService = inject(InternshipModificationService);
  private readonly internshipService = inject(InternshipService);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: UpdateServiceModel,
    public override dialogRef: MatDialogRef<EditInternshipDateModalComponent>
  ) {
    super();
  }

  // ---------------------------
  // BasePopupComponent overrides
  // ---------------------------

  override initPopup(): void {
    this.model = new UpdateServiceModel().clone<UpdateServiceModel>(this.data);

    this.model.dateModel ??= {
      issueAppointment: '',
      dueAppointment: '',
      issueDateGregorian: '',
      dueDateGregorian: '',
      issueDateHijri: '',
      dueDateHijri: '',
    };

    // IMPORTANT: date modal only
    this.model.nameModel = null;
  }

  override buildForm(): void {
    this.form = UpdateServiceModel.buildDateFormGroup(
      this.fb,
      this.model.dateModel,
      this.parseDate.bind(this),
      timeOnlyStringToDate
    );

    this.form.setValidators(this.model.formGroupValidators());
    this.form.updateValueAndValidity({ emitEvent: false });

    this.convertToHijri();
  }

  override beforeSave(): boolean {
    return this.form.valid;
  }
  override prepareModel(
    model: UpdateServiceModel,
    form: FormGroup
  ): UpdateServiceModel | Observable<UpdateServiceModel> {
    const updated = new UpdateServiceModel().clone<UpdateServiceModel>(model);

    updated.requestNumber = model.requestNumber;
    updated.nameModel = null;

    const dm = form.getRawValue().dateModel;

    // Ensure time format "HH:mm:ss"
    updated.dateModel = {
      ...dm,
      issueAppointment: dateToTimeOnlyString(dm.issueAppointment) ?? '',
      dueAppointment: dateToTimeOnlyString(dm.dueAppointment) ?? '',
    };

    return updated;
  }

  override saveFail(_error: Error): void { }

  override afterSave(updated: UpdateServiceModel, dialogRef: MatDialogRef<any, any>) {
    delete (updated as any).$$__service_name__$$;
    this.saveDate()
    dialogRef.close(updated);
  }

  // ---------------------------
  // Manual save button (like name modal)
  // ---------------------------

  saveDate(): void {
    const dm = this.form.getRawValue().dateModel;
    const payload = new UpdateServiceModel();
    payload.requestNumber = this.model.requestNumber;
    payload.nameModel = null;
    payload.dateModel = {
      ...dm,
      issueAppointment: dateToTimeOnlyString(dm.issueAppointment) ?? '',
      dueAppointment: dateToTimeOnlyString(dm.dueAppointment) ?? '',
      issueDateGregorian: formatDateToISO(dm.issueDateGregorian) ,
      dueDateGregorian: formatDateToISO(dm.dueDateGregorian) ,
    };
    delete (payload as any).$$__service_name__$$;
    switch (this.model.type) {
      case UPDATE_MODAL_TYPE.INTERNSHIP_MODIFICATION:
        this.internshipModificationService.updateInternalEmployee(payload).subscribe({
          next: () => this.dialogRef.close(payload),
          error: () => { },
        });
        break;
      case UPDATE_MODAL_TYPE.INTERNSHIP:
        this.internshipService.updateInternalEmployee(payload).subscribe({
          next: () => this.dialogRef.close(payload),
          error: () => { },
        });
        break;
      default:
        this.dialogRef.close(payload)
        break;
    }
  }

  // ---------------------------
  // Helpers
  // ---------------------------

  parseDate(value: any): Date | null {
    if (!value) return null;
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  // Hijri sync using nested paths
  convertToHijri(): void {
    this.form.get('dateModel.issueDateGregorian')?.valueChanges.subscribe((value: Date | null) => {
      if (!value) return;
      this.form.get('dateModel.issueDateHijri')?.setValue(convertDate(value, 'g', 'h'), { emitEvent: false });
    });

    this.form.get('dateModel.dueDateGregorian')?.valueChanges.subscribe((value: Date | null) => {
      if (!value) return;
      this.form.get('dateModel.dueDateHijri')?.setValue(convertDate(value, 'g', 'h'), { emitEvent: false });
    });

    this.patchHijriFromModel();
  }

  private patchHijriFromModel(): void {
    const issue = this.model?.dateModel?.issueDateGregorian;
    const due = this.model?.dateModel?.dueDateGregorian;

    this.form.patchValue(
      {
        dateModel: {
          issueDateHijri: issue ? convertDate(new Date(issue as any), 'g', 'h') : '',
          dueDateHijri: due ? convertDate(new Date(due as any), 'g', 'h') : '',
        },
      },
      { emitEvent: false }
    );
  }
}
