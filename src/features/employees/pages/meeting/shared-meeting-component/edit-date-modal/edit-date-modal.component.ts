import { convertDate, dateToTimeOnlyString, timeOnlyStringToDate } from '@/utils/general-helper';
import { Component, Inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { DatePickerModule } from 'primeng/datepicker';
import { Subject, takeUntil } from 'rxjs';
export interface EditWorkshopDatesModalValue {
  issueDateGregorian: Date | null;
  dueDateGregorian: Date | null;   // لو فعلاً عندك Date Hijri، وإلا خليه string
  issueDateHijri: Date | null;
  dueDateHijri: Date | null;
  issueAppointment: Date | string | null; // timeOnly -> Date
  dueAppointment: Date | string | null;
}

@Component({
  selector: 'app-edit-date-modal',
  standalone: true,
  imports: [ReactiveFormsModule, DatePickerModule, TranslatePipe],
  templateUrl: './edit-date-modal.component.html',
  styleUrl: './edit-date-modal.component.scss',
})
export class EditDateModalComponent {
  form = this.fb.group({
    issueDateGregorian: [null as Date | null, Validators.required],
    issueDateHijri: [null as any | null, Validators.required],
    dueDateGregorian: [null as Date | null, Validators.required],
    dueDateHijri: [null as any | null, Validators.required],
    issueAppointment: [null as Date | null, Validators.required],
    dueAppointment: [null as Date | null, Validators.required],
  });
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<EditDateModalComponent, EditWorkshopDatesModalValue | null>,
    @Inject(MAT_DIALOG_DATA) public data: EditWorkshopDatesModalValue
  ) {
    this.patchInitialValues();
    this.disableHijriFields();
    this.bindGregorianToHijri();
  }

  close(): void {
    this.dialogRef.close(null);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const result: EditWorkshopDatesModalValue = {
      issueDateGregorian: v.issueDateGregorian!,
      issueDateHijri: v.issueDateHijri!,
      dueDateGregorian: v.dueDateGregorian!,
      dueDateHijri: v.dueDateHijri!,
      issueAppointment: dateToTimeOnlyString(v.issueAppointment),
      dueAppointment: dateToTimeOnlyString(v.dueAppointment),
    };

    this.dialogRef.close(result);
  }
  private disableHijriFields(): void {
    this.form.controls.issueDateHijri.disable({ emitEvent: false });
    this.form.controls.dueDateHijri.disable({ emitEvent: false });
  }
  private patchInitialValues(): void {
    this.form.patchValue({
      issueDateGregorian: this.data?.issueDateGregorian ?? null,
      issueDateHijri: this.data?.issueDateHijri ?? null,
      dueDateGregorian: this.data?.dueDateGregorian ?? null,
      dueDateHijri: this.data?.dueDateHijri ?? null,
      issueAppointment: timeOnlyStringToDate(this.data.issueAppointment?.toString()), // "11:00" -> Date
      dueAppointment: timeOnlyStringToDate(this.data.dueAppointment?.toString()),
    });
  }
  private bindGregorianToHijri(): void {
    this.form.controls.issueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.issueDateHijri.setValue(null, { emitEvent: false });
        return;
      }
      const hijri = convertDate(val, 'g', 'h');
      this.form.controls.issueDateHijri.setValue(hijri, { emitEvent: false });
    });

    this.form.controls.dueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.dueDateHijri.setValue(null, { emitEvent: false });
        return;
      }
      const hijri = convertDate(val, 'g', 'h');
      this.form.controls.dueDateHijri.setValue(hijri, { emitEvent: false });
    });
  }
  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    this.destroy$.next();
    this.destroy$.complete();
  }
}
