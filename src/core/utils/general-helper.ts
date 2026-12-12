import { REQUEST_ACTION_TYPE_ENUM } from '@/enums/decision-enum';
import { FormArray, FormGroup, Validators } from '@angular/forms';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
// import moment from 'moment-hijri';
import 'moment-hijri';
import moment from 'moment-hijri';


export const genericDateOnlyConvertor = function (model: any) {
  if (!model) return model;

  Object.keys(model).forEach((key) => {
    const value = model[key];

    // Only transform if it's specifically a Date
    if (value instanceof Date) {
      const year = model[key].getFullYear();
      const month = `${model[key].getMonth() + 1}`.padStart(2, '0');
      const day = `${model[key].getDate()}`.padStart(2, '0');
      model[key] = `${year}-${month}-${day}`;
    }
  });

  return model;
};

export const toDateOnly = function (date: any) {
  date = new Date(date);
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const toDateTime = function (date: any) {
  date = date?.toString() ?? '';
  date = new Date(date);
  return date;
};

export function timeStringToDate(value: string): Date {
  const [hours, minutes, seconds] = value.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, seconds || 0, 0);
  return date;
}

export function dateToTimeString(date: Date): string | null {
  if (!date) return null;
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}:00`;
}

// create a function that takes a UTC date and returns the date in local time
export const toLocalTime = function (date: any) {
  date = new Date(date);
  return date.toLocaleString();
};

export function markFormGroupTouched(form: FormGroup | FormArray) {
  Object.values(form.controls).forEach((control) => {
    if (control instanceof FormGroup || control instanceof FormArray) {
      markFormGroupTouched(control); // Recursive call
    } else {
      control.markAsTouched();
    }
  });
}

export function convertUtcToKsaTime(utcDateTime: Date | string): Date {
  const utcDate = new Date(utcDateTime);

  // Ensure the input is treated as UTC and add 3 hours to convert to KSA time
  const ksaTime = new Date(utcDate.getTime() + 3 * 60 * 60 * 1000);

  return ksaTime;
}

// Format time string (HH:MM:SS) to 12-hour format
export function formatTimeTo12Hour(
  timeString: string,
  locale: 'en-US' | 'ar-EG' = 'en-US'
): string {
  if (!timeString) return '';

  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  // Always use 'en-US' to ensure numbers are Latin digits
  const formatted = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  if (locale === 'ar-EG') {
    return formatted.replace('AM', 'ص').replace('PM', 'م');
  }

  return formatted;
}

// Format Date object to 12-hour format
export function formatDateTo12Hour(date: Date, locale: 'en-US' | 'ar-EG' = 'en-US'): string {
  if (!date) return '';

  // Always use 'en-US' to ensure numbers are Latin digits
  const formatted = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  if (locale === 'ar-EG') {
    return formatted.replace('AM', 'ص').replace('PM', 'م');
  }

  return formatted;
}

export function formatSwipeTime(
  swipeTime: string | undefined,
  locale: 'en-US' | 'ar-EG' = 'en-US'
): { date: string; time: string } {
  if (!swipeTime) return { date: '', time: '' };

  const dateTime = new Date(swipeTime);
  const date = dateTime.toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const time = dateTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  if (locale === 'ar-EG') {
    return {
      date: date.replace('AM', 'ص').replace('PM', 'م'),
      time: time.replace('AM', 'ص').replace('PM', 'م'),
    };
  }

  return { date, time };
}

export function formatDateToISO(date: Date | null ): string | undefined | null {
  if (!date) return undefined;
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}T00:00:00`;
}

export function formatDateOnly(value: string | Date | null | undefined): string | null {
  if (!value) return null;
  if (typeof value === 'string') return value.split('T')[0];

  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Validator to check if the end date is after the start date(PASS START , END ==> IN BUILDING IN COMPONENT )
export function dateAfterValidator(startControlName: string, endControlName: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const startControl = group.get(startControlName);
    const endControl = group.get(endControlName);

    if (!startControl || !endControl) return null;
    const start = startControl.value;
    const end = endControl.value;
    if (!start || !end) {
      if (endControl.hasError('beforeStart')) {
        const errors = { ...endControl.errors };
        delete errors['beforeStart'];
        endControl.setErrors(Object.keys(errors).length ? errors : null);
      }
      return null;
    }
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (endDate < startDate) {
      endControl.setErrors({ ...endControl.errors, beforeStart: true });
    } else {
      if (endControl.hasError('beforeStart')) {
        const errors = { ...endControl.errors };
        delete errors['beforeStart'];
        endControl.setErrors(Object.keys(errors).length ? errors : null);
      }
    }

    return null; // We don't need a group-level error here
  };
}
export function timeOnlyToDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const [hh, mm, ss = '0'] = value.split(':');
  const d = new Date();
  d.setHours(+hh, +mm, +ss, 0);
  return d;
}

export function dateToTimeOnlyString(value: Date | null | undefined): string | null {
  if (!value) return null;
  const hh = value.getHours().toString().padStart(2, '0');
  const mm = value.getMinutes().toString().padStart(2, '0');
  const ss = value.getSeconds().toString().padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}
export function timeOnlyStringToDate(value: unknown): Date | null {
  if (value == null) return null;

  // If already a Date, return it
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value;

  // If it's a number (timestamp), try to parse
  if (typeof value === 'number') {
    const d = new Date(value);
    return isNaN(d.getTime()) ? null : d;
  }

  // If it's not a string, try best effort
  const str = typeof value === 'string' ? value : String(value);
  const trimmed = str.trim();
  if (!trimmed) return null;

  // Accept "HH:mm" or "HH:mm:ss"
  const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(trimmed);
  if (!m) return null;

  const hh = Number(m[1]);
  const mm = Number(m[2]);
  const ss = Number(m[3] ?? '0');

  if (hh > 23 || mm > 59 || ss > 59) return null;

  const d = new Date();
  d.setHours(hh, mm, ss, 0);
  return d;
}


export function convertDate(
  dateThatWillBeConverted: string | Date,
  inputFormat: 'h' | 'g' | string, // required
  outputFormat = 'YYYY-MM-DD'
): string {
  // 'h' maps to a standard Hijri format.
  if (outputFormat === 'h') outputFormat = 'iYYYY-iMM-iDD';
  // 'g' maps to a standard Gregorian format.
  if (outputFormat === 'g') outputFormat = 'YYYY-MM-DD';

  try {
    if (!dateThatWillBeConverted) {
      console.warn('⚠️ Missing "dateThatWillBeConverted" parameter.');
      return '';
    }

    moment.locale('en');

    const gregorianFormats = [
      'YYYY-MM-DD',
      'YYYY/MM/DD',
      'DD/MM/YYYY',
      'MM/DD/YYYY',
      'YYYYMMDD',
      'DD MMMM YYYY',
      'YYYY-MM-DD HH:mm:ss',
      'YYYY/MM/DD HH:mm:ss',
      'YYYY-MM-DD HH:mm',
      'YYYY/MM/DD HH:mm',
      'YYYY-MM-DDTHH:mm:ss',
      'YYYY-MM-DDTHH:mm:ssZ',
    ];

    const hijriFormats = [
      'iYYYY/iMM/iDD',
      'iDD-iMM-iYYYY',
      'iYYYYiMMiDD',
      'iDD iMMMM iYYYY',
      'iD iMMMM iYYYY',
      'iMMMM iD iYYYY',
      'iYYYY iMMMM iD',
      'iYYYY-iMM-iDD',
      'iDD/iMM/iYYYY',
      'iYYYY iMM iDD',
      'iYYYY.iMM.iDD',
      'iYYYY iMMMM',
      'iMMMM iYYYY',
    ];

    // تحويل الإدخال إلى string مع الوقت صفر
    const inputString =
      dateThatWillBeConverted instanceof Date
        ? moment(dateThatWillBeConverted).format('YYYY-MM-DD')
        : dateThatWillBeConverted;

    let parsedMoment: moment.Moment | null = null;

    if (inputFormat === 'g') {
      for (const format of gregorianFormats) {
        const tryParse = moment(inputString, format, true).startOf('day');
        if (tryParse.isValid()) {
          parsedMoment = tryParse;
          break;
        }
      }
    } else if (inputFormat === 'h') {
      for (const format of hijriFormats) {
        const tryParse = moment(inputString, format, true).startOf('day');
        if (tryParse.isValid()) {
          parsedMoment = tryParse;
          break;
        }
      }
    } else {
      parsedMoment = moment(inputString, inputFormat, true).startOf('day');
    }

    if (!parsedMoment || !parsedMoment.isValid()) {
      console.warn(`⚠️ Could not parse date "${inputString}" with given or inferred formats.`);
      return '';
    }

    return parsedMoment.format(outputFormat);
  } catch (error) {
    console.error('❌ Error during date conversion:', error);
    return '';
  }
}

export function formatDateToUtcMidnightISO(date: Date | null): string | undefined {
  if (!date) return undefined;

  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();

  // force UTC midnight for the SAME calendar day
  return new Date(Date.UTC(y, m, d, 0, 0, 0)).toISOString(); // ...T00:00:00.000Z
}

export type StatusStyle = { badge: string; dot: string };
export type EnumLike = Record<string, string | number>;

export function resolveStatusStyle(
  statusId: number,
  STATUS_ENUM: EnumLike,
  underProcessingStatuses: number[]
): StatusStyle {
  if (underProcessingStatuses.includes(statusId)) {
    return { badge: 'badge-blue', dot: 'dot-blue' };
  }

  const v = (key: string) => Number(STATUS_ENUM[key]);

  switch (statusId) {
    case v('PendingCompletionOfRequirements'):
      return { badge: 'badge-red', dot: 'dot-red' };
    case v('PendingInvoicePayment'):
      return { badge: 'badge-orange', dot: 'dot-orange' };
    case v('LicenseIssued'):
      return { badge: 'badge-green', dot: 'dot-green' };
    case v('RequestClosedPaymentInvoiceExpired'):
      return { badge: 'badge-gray', dot: 'dot-gray' };
    case v('RequestRejected'):
      return { badge: 'badge-red', dot: 'dot-red' };
    case v('Draft'):
    default:
      return { badge: 'badge-gray', dot: 'dot-gray' };
  }
}

export type BadgeStyle = { badge: string; dot: string };

// ✅ Map (ActionTypeId -> style)
const actionTypeStyleMap: Record<number, BadgeStyle> = {
  // ✅ green
  [REQUEST_ACTION_TYPE_ENUM.REQUEST_APPROVED]: { badge: 'badge-green', dot: 'dot-green' },
  [REQUEST_ACTION_TYPE_ENUM.APPROVED_PENDING_INVOICE_PAYMENT]: {
    badge: 'badge-green',
    dot: 'dot-green',
  },

  // 🔵 blue
  [REQUEST_ACTION_TYPE_ENUM.RETURNED_FOR_MODIFICATIONS]: { badge: 'badge-blue', dot: 'dot-blue' },
  [REQUEST_ACTION_TYPE_ENUM.REQUEST_RETURNED_TO_YOU]: { badge: 'badge-blue', dot: 'dot-blue' },

  // 🔴 red
  [REQUEST_ACTION_TYPE_ENUM.REQUEST_REJECTED]: { badge: 'badge-red', dot: 'dot-red' },

  // ⚪ gray
  [REQUEST_ACTION_TYPE_ENUM.REQUEST_SUBMITTED_SUCCESSFULLY]: {
    badge: 'badge-gray',
    dot: 'dot-gray',
  },
  [REQUEST_ACTION_TYPE_ENUM.REQUEST_BEING_REVIEWED]: { badge: 'badge-gray', dot: 'dot-gray' },
  [REQUEST_ACTION_TYPE_ENUM.ASSIGNED_TO_SPECIALIST]: { badge: 'badge-gray', dot: 'dot-gray' },
  [REQUEST_ACTION_TYPE_ENUM.WAITING_FEE_PAYMENT]: { badge: 'badge-gray', dot: 'dot-gray' },
  [REQUEST_ACTION_TYPE_ENUM.REQUEST_RESUBMITTED]: { badge: 'badge-gray', dot: 'dot-gray' },
  [REQUEST_ACTION_TYPE_ENUM.REQUEST_CANCELED]: { badge: 'badge-gray', dot: 'dot-gray' },
};

// ✅ Return BadgeStyle (badge + dot) like resolveStatusStyle
export function resolveActionTypeStyle(actionTypeId?: number | null): BadgeStyle {
  if (!actionTypeId) return { badge: 'badge-gray', dot: 'dot-gray' };
  return actionTypeStyleMap[actionTypeId] ?? { badge: 'badge-gray', dot: 'dot-gray' };
}

// ✅ If you only want class string
export function resolveActionTypeBadgeClass(actionTypeId?: number | null): string {
  return resolveActionTypeStyle(actionTypeId).badge;
}

// ✅ If you only want dot class string
export function resolveActionTypeDotClass(actionTypeId?: number | null): string {
  return resolveActionTypeStyle(actionTypeId).dot;
}

export function formatToTime(d: Date | null | undefined): string | null {
  if (!d) return null;
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function daysBetween(start: Date | null, end: Date | null, inclusive = true): number {
  if (!start || !end) return 0;

  // normalize to midnight to avoid timezone/time differences
  const s = new Date(start);
  s.setHours(0, 0, 0, 0);
  const e = new Date(end);
  e.setHours(0, 0, 0, 0);

  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = Math.floor((e.getTime() - s.getTime()) / msPerDay);

  if (diff < 0) return 0;
  return inclusive ? diff + 1 : diff;
}
