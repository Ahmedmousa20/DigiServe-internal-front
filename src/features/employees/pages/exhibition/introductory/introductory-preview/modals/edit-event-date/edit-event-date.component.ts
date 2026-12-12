import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DatePicker } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { convertDate, formatToTime } from '@/utils/general-helper';
import { TranslatePipe } from '@ngx-translate/core';
import { SystemSettingService } from '@/services/setting/system-setting.service';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';

const EVENT_CONTINUE_DAYS_KEY = 'EVENT_CONTINUE_DAYS';

type DialogData = {
  issueDateGregorian?: string | Date | null;
  issueDateHijri?: string | Date | null;
  dueDateGregorian?: string | Date | null;
  dueDateHijri?: string | Date | null;
  timeFrom?: any;
  timeTo?: any;
  serviceTypeId?: number | null;
};

@Component({
  selector: 'app-edit-event-date',
  imports: [ReactiveFormsModule, DatePicker, TableModule, TranslatePipe],
  templateUrl: './edit-event-date.component.html',
  styleUrl: './edit-event-date.component.scss',
})
export class EditEventDateComponent implements OnInit {
  private dialogRef = inject(MatDialogRef<EditEventDateComponent>);
  private data = inject(MAT_DIALOG_DATA) as DialogData;
  private fb = inject(FormBuilder);
  private systemSettingService = inject(SystemSettingService);

  eventContinueDays: number | null = null;
  dueDateMinDate: Date | undefined;
  dueDateMaxDate: Date | undefined;

  form = this.fb.group({
    issueDateGregorian: [this.toDate(this.data?.issueDateGregorian), [Validators.required]],
    issueDateHijri: [
      { value: this.toDate(this.data?.issueDateHijri), disabled: true },
      [Validators.required],
    ],
    dueDateGregorian: [this.toDate(this.data?.dueDateGregorian), [Validators.required]],
    dueDateHijri: [
      { value: this.toDate(this.data?.dueDateHijri), disabled: true },
      [Validators.required],
    ],
    timeFrom: [this.toTimeDate(this.data?.timeFrom), [Validators.required]],
    timeTo: [this.toTimeDate(this.data?.timeTo), [Validators.required]],
  });

  constructor() {
    this.listenToGregorianChanges();
  }

  ngOnInit(): void {
    this.updateDueDateRange();
    this.loadEventContinueDays();
  }

  private loadEventContinueDays(): void {
    const serviceTypeId = this.data?.serviceTypeId;
    if (!serviceTypeId) return;
    this.systemSettingService.getSystemSettingsByTypeId(serviceTypeId).subscribe({
      next: (settings: SystemSetting[]) => {
        const setting = (settings ?? []).find((s) => s.key === EVENT_CONTINUE_DAYS_KEY);
        this.eventContinueDays = setting?.value ?? null;
        this.updateDueDateRange();
      },
    });
  }

  private listenToGregorianChanges(): void {
    this.form.controls.issueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.issueDateHijri.setValue(null, { emitEvent: false });
      } else {
        const hijri = new Date(convertDate(val, 'g', 'h'));
        this.form.controls.issueDateHijri.setValue(hijri, { emitEvent: false });
      }
      this.updateDueDateRange();
    });

    this.form.controls.dueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.dueDateHijri.setValue(null, { emitEvent: false });
        return;
      }
      const hijri = new Date(convertDate(val, 'g', 'h'));
      this.form.controls.dueDateHijri.setValue(hijri, { emitEvent: false });
    });
  }

  private updateDueDateRange(): void {
    const issueDate = this.form.controls.issueDateGregorian.value;
    const dueControl = this.form.controls.dueDateGregorian;

    if (!issueDate) {
      // No start date selected yet: block the end-date calendar.
      this.dueDateMinDate = undefined;
      this.dueDateMaxDate = undefined;
      if (dueControl.enabled) dueControl.disable({ emitEvent: false });
      return;
    }

    if (dueControl.disabled) dueControl.enable({ emitEvent: false });

    const min = this.stripTime(issueDate);
    this.dueDateMinDate = min;
    // The allowed window spans exactly eventContinueDays days, start date included,
    // so the last selectable day is start + (days - 1).
    this.dueDateMaxDate =
      this.eventContinueDays && this.eventContinueDays > 0
        ? this.addDays(min, this.eventContinueDays - 1)
        : undefined;

    // Reset the end date if it falls outside the allowed range.
    const due = dueControl.value ? this.stripTime(dueControl.value) : null;
    if (
      due &&
      (due.getTime() < min.getTime() ||
        (this.dueDateMaxDate && due.getTime() > this.dueDateMaxDate.getTime()))
    ) {
      dueControl.setValue(null);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    this.dialogRef.close({
      ...v,
      timeFrom: formatToTime(v.timeFrom as any),
      timeTo: formatToTime(v.timeTo as any),
    });
  }

  cancel(): void {
    this.dialogRef.close(null);
  }

  private toDate(value: any): Date | null {
    if (!value) return null;
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  // Accepts "HH:mm", "HH:mm:ss", "hh:mm AM/PM" (or Arabic ص/م), ISO datetime
  // strings and Date objects; returns null instead of an invalid (NaN) date.
  private toTimeDate(value: any): Date | null {
    if (!value) return null;
    if (value instanceof Date) return isNaN(value.getTime()) ? null : value;

    const str = String(value).trim();
    if (!str) return null;

    const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*(AM|PM|am|pm|ص|م))?$/.exec(str);
    if (m) {
      let hours = Number(m[1]);
      const minutes = Number(m[2]);
      const seconds = Number(m[3] ?? '0');
      const marker = m[4]?.toLowerCase();
      if ((marker === 'pm' || marker === 'م') && hours < 12) hours += 12;
      if ((marker === 'am' || marker === 'ص') && hours === 12) hours = 0;
      if (hours > 23 || minutes > 59 || seconds > 59) return null;
      const d = new Date();
      d.setHours(hours, minutes, seconds, 0);
      return d;
    }

    // Full date/datetime string (e.g. "0001-01-01T09:00:00"): use its time part
    const parsed = new Date(str);
    if (!isNaN(parsed.getTime())) {
      const d = new Date();
      d.setHours(parsed.getHours(), parsed.getMinutes(), parsed.getSeconds(), 0);
      return d;
    }

    return null;
  }

  private stripTime(value: Date): Date {
    const d = new Date(value);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  private addDays(date: Date, days: number): Date {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  }
}
