import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function fromBeforeToValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const fromDateRaw = control.get('eventDateFrom')?.value;
    const toDateRaw = control.get('eventDateTo')?.value;
    const fromTimeRaw = control.get('eventStartTime')?.value;
    const toTimeRaw = control.get('eventEndTime')?.value;

    if (fromDateRaw && toDateRaw && fromTimeRaw && toTimeRaw) {
      const fromDate = new Date(fromDateRaw);
      const toDate = new Date(toDateRaw);
      const fromTime = new Date(fromTimeRaw);
      const toTime = new Date(toTimeRaw);
      // If same day, compare times
      if (fromDate.toDateString() === toDate.toDateString()) {
        if (fromTime >= toTime) {
          return { fromAfterTo: true };
        }
      }
    }
    return null;
  };
}
