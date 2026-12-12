import { convertDate, dateToTimeOnlyString, timeOnlyStringToDate } from '@/utils/general-helper';
import { Component, Inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { DatePickerModule } from 'primeng/datepicker';
import { Subject, takeUntil } from 'rxjs';
export interface EditissueDateGregoriansModalValue {
  issueDateGregorian: Date | null;
  issueDateHijri: Date | null | string;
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
    issueAppointment: [null as Date | null, Validators.required],
    dueAppointment: [null as Date | null, Validators.required],
  });
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<
      EditDateModalComponent,
      EditissueDateGregoriansModalValue | null
    >,
    @Inject(MAT_DIALOG_DATA) public data: EditissueDateGregoriansModalValue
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
    const result: EditissueDateGregoriansModalValue = {
      issueDateGregorian: v.issueDateGregorian , //  v.issueDateGregorian,
      issueDateHijri:  v.issueDateHijri!,
      issueAppointment: dateToTimeOnlyString(v.issueAppointment),
      dueAppointment: dateToTimeOnlyString(v.dueAppointment),
    };

    this.dialogRef.close(result);
  }
  private disableHijriFields(): void {
    this.form.controls.issueDateHijri.disable({ emitEvent: false });
  }
  private patchInitialValues(): void {
    this.form.patchValue({
      issueDateGregorian: new Date(this.data?.issueDateGregorian as any),
      issueDateHijri: this.data?.issueDateHijri ?? null,
      issueAppointment: timeOnlyStringToDate(this.data.issueAppointment?.toString()), // "11:00" -> Date
      dueAppointment: timeOnlyStringToDate(this.data.dueAppointment?.toString()),
    });
  }
  private bindGregorianToHijri(): void {
    // this.form
    //   .get('issueDateGregorian')
    //   ?.valueChanges.pipe(takeUntil(this.destroy$))
    //   .subscribe((v) => {
    //     if (v) {
    //       const hijri = v ? convertDate(v, 'g', 'h') : '';
    //       this.form.get('issueDateHijri')?.setValue(new Date(hijri), { emitEvent: false }); // convertDate('2022-11-11', 'g', 'h'));
    //       this.data.issueDateHijri = new Date(hijri);
    //     }
    //   });

    this.form.controls.issueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.issueDateHijri.setValue(null, { emitEvent: false });
        return;
      }
      const hijri = convertDate(val, 'g', 'h');
      this.form.controls.issueDateHijri.setValue(hijri, { emitEvent: false });
    });
  }
  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    this.destroy$.next();
    this.destroy$.complete();
  }
}
