import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Component, inject, OnInit } from '@angular/core';
import { DatePicker } from 'primeng/datepicker';
import { TableModule } from 'primeng/table';
import {
  convertDate,
  daysBetween,
  formatDateOnly,
  formatDateToISO,
  formatToTime,
  timeStringToDate,
} from '@/utils/general-helper';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';
import { DatePipe } from '@angular/common';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';

const EVENT_CONTINUE_DAYS_KEY = 'EVENT_CONTINUE_DAYS';

type ConsumptiveDateRow = {
  issueDateGregorian?: string | Date | null;
  issueDateHijri?: string | Date | null;
  dueDateGregorian?: string | Date | null;
  dueDateHijri?: string | Date | null;
};

@Component({
  selector: 'app-edit-date-modal',
  imports: [FormsModule, DatePicker, TableModule, TranslatePipe, ReactiveFormsModule, DatePipe],
  templateUrl: './edit-date-modal.component.html',
  styleUrl: './edit-date-modal.component.scss',
})
export class EditDateModalComponent implements OnInit {
  private dialogRef = inject(MatDialogRef<EditDateModalComponent>);
  private data = inject(MAT_DIALOG_DATA) as any;
  private fb = inject(FormBuilder);

  maxAllowedDays = this.data?.maxAllowedSeparateDays ?? 7;
  disabledConsumptiveDates: Date[] = [];
  seTtingOfNumberOfDates = {
    // Seven inclusive event days means the end date can be six days after the start.
    maxEndDateCanChoose: 6,
  };
  minEndDate!: Date;
  maxEndDate!: Date;
  today = new Date();
  form = this.fb.group({
    // radio
    isEventHeldOnSeparateDays: [!!this.data?.isEventHeldOnSeparateDays],

    // single mode (same as your first modal)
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

    // separate days mode - "current period" inputs (4 date pickers above table)
    periodIssueDateGregorian: [null as Date | null],
    periodIssueDateHijri: [{ value: null as Date | null, disabled: true }],
    periodDueDateGregorian: [null as Date | null],
    periodDueDateHijri: [{ value: null as Date | null, disabled: true }],

    // list
    consumptiveDates: this.fb.array([] as any[]),

    // time always
    timeFrom: [timeStringToDate(this.data?.timeFrom), [Validators.required]],
    timeTo: [timeStringToDate(this.data?.timeTo), [Validators.required]],
  });

  showDetails = false;

  get consumptiveDatesFA(): FormArray {
    return this.form.controls.consumptiveDates as FormArray;
  }

  // used for table binding
  get consumptiveDatesValue(): ConsumptiveDateRow[] {
    return (this.consumptiveDatesFA.getRawValue() ?? []) as ConsumptiveDateRow[];
  }

  get usedSeparateDays(): number {
    const rows = this.consumptiveDatesFA.getRawValue() as any[];

    return rows.reduce((sum, r) => {
      const start = r?.issueDateGregorian ? new Date(r.issueDateGregorian) : null;
      const end = r?.dueDateGregorian ? new Date(r.dueDateGregorian) : null;

      return sum + daysBetween(start, end, true); // inclusive
    }, 0);
  }

  get progressPercent(): number {
    const p = (this.usedSeparateDays / this.maxAllowedDays) * 100;
    return Math.max(0, Math.min(100, p));
  }

  constructor() {
    this.showDetails = !!this.form.controls.isEventHeldOnSeparateDays.value;

    // keep UI in sync
    this.form.controls.isEventHeldOnSeparateDays.valueChanges.subscribe((v) => {
      this.showDetails = !!v;
    });
    this.initRows();
    this.listenToggle();
    this.listenSingleGregorianChanges();
    this.listenPeriodGregorianChanges();
    this.watchStartDateChangeDynamic('issueDateGregorian', 'dueDateGregorian');
    this.watchStartDateChangeDynamic('periodIssueDateGregorian', 'periodDueDateGregorian');
  }

  ngOnInit() {
    this.loadSystemSettings();
    setTimeout(() => {
      this.setupComponent();
    });

    this.refreshDisabledConsumptiveDates();
  }

  private loadSystemSettings(): void {
    const settings = (this.data?.consumptiveSettings ?? []) as SystemSetting[];
    const eventContinueDays = this.getSettingValue(settings, EVENT_CONTINUE_DAYS_KEY);

    this.seTtingOfNumberOfDates = {
      maxEndDateCanChoose:
        eventContinueDays === null
          ? this.seTtingOfNumberOfDates.maxEndDateCanChoose
          : Math.max(eventContinueDays - 1, 0),
    };
  }

  private getSettingValue(settings: SystemSetting[], key: string): number | null {
    const value = settings.find((setting) => setting.key === key)?.value;
    if (value === null || value === undefined) return null;

    const numericValue = Number(value);
    return Number.isFinite(numericValue) ? numericValue : null;
  }

  // ---------------- init ----------------
  private initRows(): void {
    const rows = this.data?.consumptiveDates ?? [];
    rows.forEach((r: any) => this.pushRow(r));
  }

  // ---------------- toggle mode ----------------
  private listenToggle(): void {
    this.form.controls.isEventHeldOnSeparateDays.valueChanges.subscribe((isSeparate) => {
      // Clear "period" inputs when switching
      this.form.controls.periodIssueDateGregorian.setValue(null, { emitEvent: false });
      this.form.controls.periodIssueDateHijri.setValue(null, { emitEvent: false });
      this.form.controls.periodDueDateGregorian.setValue(null, { emitEvent: false });
      this.form.controls.periodDueDateHijri.setValue(null, { emitEvent: false });

      if (isSeparate) {
        this.syncDateConstraintsDynamic('periodIssueDateGregorian', 'periodDueDateGregorian');
      } else {
        this.syncDateConstraintsDynamic('issueDateGregorian', 'dueDateGregorian');
      }
    });
  }

  // ---------------- hijri sync (single) ----------------
  private listenSingleGregorianChanges(): void {
    this.form.controls.issueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.issueDateHijri.setValue(null, { emitEvent: false });
        return;
      }
      this.form.controls.issueDateHijri.setValue(new Date(convertDate(val, 'g', 'h')), {
        emitEvent: false,
      });
    });

    this.form.controls.dueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.dueDateHijri.setValue(null, { emitEvent: false });
        return;
      }
      this.form.controls.dueDateHijri.setValue(new Date(convertDate(val, 'g', 'h')), {
        emitEvent: false,
      });
    });
  }

  // ---------------- hijri sync (period inputs above table) ----------------
  private listenPeriodGregorianChanges(): void {
    this.form.controls.periodIssueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.periodIssueDateHijri.setValue(null, { emitEvent: false });
        return;
      }
      this.form.controls.periodIssueDateHijri.setValue(new Date(convertDate(val, 'g', 'h')), {
        emitEvent: false,
      });
    });

    this.form.controls.periodDueDateGregorian.valueChanges.subscribe((val) => {
      if (!val) {
        this.form.controls.periodDueDateHijri.setValue(null, { emitEvent: false });
        return;
      }
      this.form.controls.periodDueDateHijri.setValue(new Date(convertDate(val, 'g', 'h')), {
        emitEvent: false,
      });
    });
  }

  // ---------------- add/delete row (table is td only) ----------------
  addPeriod(): void {
    // validate the "period" 4 fields only
    const periodValid =
      !!this.form.controls.periodIssueDateGregorian.value &&
      !!this.form.controls.periodIssueDateHijri.value &&
      !!this.form.controls.periodDueDateGregorian.value &&
      !!this.form.controls.periodDueDateHijri.value;

    if (!periodValid) {
      // mark them touched
      this.form.controls.periodIssueDateGregorian.markAsTouched();
      this.form.controls.periodDueDateGregorian.markAsTouched();
      this.form.controls.periodIssueDateHijri.markAsTouched();
      this.form.controls.periodDueDateHijri.markAsTouched();
      return;
    }

    const start = this.form.controls.periodIssueDateGregorian.value;
    const end = this.form.controls.periodDueDateGregorian.value;
    const newPeriodDays = daysBetween(start, end, true);

    if (this.usedSeparateDays + newPeriodDays > this.maxAllowedDays) return;
    if (this.isDateRangeOverlapping(start!, end!)) return;

    const row: ConsumptiveDateRow = {
      issueDateGregorian: this.form.controls.periodIssueDateGregorian.value,
      issueDateHijri: this.form.controls.periodIssueDateHijri.value,
      dueDateGregorian: this.form.controls.periodDueDateGregorian.value,
      dueDateHijri: this.form.controls.periodDueDateHijri.value,
    };

    this.pushRow(row);
    this.refreshDisabledConsumptiveDates();

    // reset inputs after adding
    this.form.controls.periodIssueDateGregorian.setValue(null);
    this.form.controls.periodIssueDateHijri.setValue(null);
    this.form.controls.periodDueDateGregorian.setValue(null);
    this.form.controls.periodDueDateHijri.setValue(null);
  }

  private pushRow(initial?: ConsumptiveDateRow): void {
    const g = this.fb.group({
      issueDateGregorian: [this.toDate(initial?.issueDateGregorian), [Validators.required]],
      issueDateHijri: [this.toDate(initial?.issueDateHijri), [Validators.required]],
      dueDateGregorian: [this.toDate(initial?.dueDateGregorian), [Validators.required]],
      dueDateHijri: [this.toDate(initial?.dueDateHijri), [Validators.required]],
    });

    this.consumptiveDatesFA.push(g);
  }

  removeRow(i: number): void {
    this.consumptiveDatesFA.removeAt(i);
    this.refreshDisabledConsumptiveDates();
  }

  private isDateRangeOverlapping(newStart: Date, newEnd: Date): boolean {
    return this.consumptiveDatesValue.some((row) => {
      const existingStart = this.toDate(row.issueDateGregorian);
      const existingEnd = this.toDate(row.dueDateGregorian);

      return !!existingStart && !!existingEnd && newStart <= existingEnd && newEnd >= existingStart;
    });
  }

  // ---------------- submit/cancel ----------------
  submit(): void {
    // validate time always
    this.form.controls.timeFrom.markAsTouched();
    this.form.controls.timeTo.markAsTouched();

    if (!this.showDetails) {
      // single mode validate single fields
      if (
        this.form.controls.issueDateGregorian.invalid ||
        this.form.controls.dueDateGregorian.invalid ||
        this.form.controls.timeFrom.invalid ||
        this.form.controls.timeTo.invalid
      ) {
        this.form.markAllAsTouched();
        return;
      }

      const raw = this.form.getRawValue();
      this.dialogRef.close({
        isEventHeldOnSeparateDays: false,
        issueDateGregorian: formatDateToISO(raw.issueDateGregorian),
        issueDateHijri: formatDateOnly(raw.issueDateHijri),
        dueDateGregorian: formatDateToISO(raw.dueDateGregorian),
        dueDateHijri: formatDateOnly(raw.dueDateHijri),
        consumptiveDates: [],
        timeFrom: formatToTime(raw.timeFrom as any),
        timeTo: formatToTime(raw.timeTo as any),
        totalDays: daysBetween(raw.issueDateGregorian, raw.dueDateGregorian, true),
      });
      return;
    }

    // separate mode: list must have at least 1 row (حسب business)
    if (
      this.consumptiveDatesFA.length === 0 ||
      this.form.controls.timeFrom.invalid ||
      this.form.controls.timeTo.invalid
    ) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();
    this.dialogRef.close({
      isEventHeldOnSeparateDays: true,
      consumptiveDates: this.consumptiveDatesValue.map((item) => ({
        ...item,
        issueDateGregorian: formatDateToISO(this.toDate(item.issueDateGregorian)),
        issueDateHijri: formatDateOnly(item.issueDateHijri),
        dueDateGregorian: formatDateToISO(this.toDate(item.dueDateGregorian)),
        dueDateHijri: formatDateOnly(item.dueDateHijri),
      })),
      timeFrom: formatToTime(raw.timeFrom as any),
      timeTo: formatToTime(raw.timeTo as any),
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

  //#region  handel dates validation
  private setupComponent(): void {
    if (!this.form) {
      console.warn('Form not yet initialized, waiting for parent binding...');
      return;
    }
    if (this.form.get('isEventHeldOnSeparateDays')?.value == true) {
      this.setupOfArrayDates();
    } else {
      this.setupNormalDateWithoutArray();
    }
  }

  setupOfArrayDates() {
    this.convertToHijriDynamic([
      {
        gregorian: 'periodIssueDateGregorian',
        hijri: 'periodIssueDateHijri',
      },
      {
        gregorian: 'periodDueDateGregorian',
        hijri: 'periodDueDateHijri',
      },
    ]);
    this.syncDateConstraintsDynamic('periodIssueDateGregorian', 'periodDueDateGregorian');
  }
  setupNormalDateWithoutArray() {
    this.convertToHijriDynamic([
      {
        gregorian: 'issueDateGregorian',
        hijri: 'issueDateHijri',
      },
      {
        gregorian: 'dueDateGregorian',
        hijri: 'dueDateHijri',
      },
    ]);
    this.syncDateConstraintsDynamic('issueDateGregorian', 'dueDateGregorian');
    this.applyEndDateConstraintsOnLoad();
  }
  //#endregion

  //#region HELPER CONVERTING HIGRI
  convertToHijriDynamic(datePairs: { gregorian: string; hijri: string }[]) {
    if (!this.form) return;
    datePairs.forEach((pair) => {
      const control = this.form.get(pair.gregorian);

      if (control) {
        control.valueChanges.subscribe((value) => {
          if (value) {
            const hijriDate = convertDate(value, 'g', 'h');
            this.form.get(pair.hijri)?.setValue(hijriDate, { emitEvent: false });
          }
        });
      }
    });
  }

  private syncDateConstraintsDynamic(issueControlName: string, dueControlName: string) {
    const rawIssue = this.form.get(issueControlName)?.value;
    const issue = rawIssue ? this.normalizeDate(new Date(rawIssue)) : null;
    // Both modes allow exactly EVENT_CONTINUE_DAYS days, start date included, so
    // the last selectable end date is start + (EVENT_CONTINUE_DAYS - 1). The total
    // number of selected event days is enforced independently by maxAllowedDays.
    const maxDays = this.seTtingOfNumberOfDates.maxEndDateCanChoose;

    if (issue) {
      this.minEndDate = new Date(issue.getFullYear(), issue.getMonth(), issue.getDate());
      this.maxEndDate = new Date(issue.getFullYear(), issue.getMonth(), issue.getDate() + maxDays);
    } else {
      // No start date picked yet: anchor the end-date window on today.
      const today = this.normalizeDate(new Date());
      this.minEndDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      this.maxEndDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + maxDays);
    }

    const rawDue = this.form.get(dueControlName)?.value;
    const due = rawDue ? this.normalizeDate(new Date(rawDue)) : null;

    if (due && (due < this.minEndDate || due > this.maxEndDate)) {
      this.form.get(dueControlName)?.setValue(null, { emitEvent: false });
    }
  }
  watchStartDateChangeDynamic(issueControlName: string, dueControlName: string) {
    if (!this.form) return;

    // Clean up previous subscription
    const issueControl = this.form.get(issueControlName);
    if (!issueControl) return;

    // Subscribe to changes
    issueControl.valueChanges.subscribe((value) => {
      if (value) {
        this.syncDateConstraintsDynamic(issueControlName, dueControlName);
        this.form.updateValueAndValidity({ emitEvent: false });
      }
    });
  }

  private normalizeDate(date: Date): Date {
    if (!date) return new Date();
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  }

  applyEndDateConstraintsOnLoad() {
    if (!this.form) return;

    const startDate = this.form.get('issueDateGregorian')?.value;
    if (!startDate) return;

    const normalizedStart = this.normalizeDate(new Date(startDate));
    this.minEndDate = normalizedStart;
    this.maxEndDate = new Date(
      normalizedStart.getFullYear(),
      normalizedStart.getMonth(),
      normalizedStart.getDate() + this.seTtingOfNumberOfDates.maxEndDateCanChoose
    );

    const endDate = this.form.get('dueDateGregorian')?.value;
    if (endDate) {
      const normalizedEnd = this.normalizeDate(new Date(endDate));
      if (normalizedEnd < this.minEndDate || normalizedEnd > this.maxEndDate) {
        this.form.get('dueDateGregorian')?.setValue(null, { emitEvent: false });
      }
    }
  }

  private refreshDisabledConsumptiveDates(): void {
    const disabledDates: Date[] = [];

    this.consumptiveDatesValue.forEach((item) => {
      const start = new Date(item.issueDateGregorian as any);
      const end = new Date(item.dueDateGregorian as any);

      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        disabledDates.push(new Date(d.getFullYear(), d.getMonth(), d.getDate()));
      }
    });

    // Always replace the array reference so PrimeNG refreshes its cached calendar state.
    this.disabledConsumptiveDates = disabledDates;
  }
  //#endregion
}
