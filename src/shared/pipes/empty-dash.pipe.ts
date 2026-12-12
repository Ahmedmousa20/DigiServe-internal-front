import { Pipe, PipeTransform } from '@angular/core';

/**
 * Shows a placeholder ('-' by default) for empty values in read-only views.
 * Empty means null, undefined, NaN or a blank string. 0 and false are kept as-is.
 */
export function isEmptyValue(value: unknown): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value === 'number') return Number.isNaN(value);
  if (typeof value === 'string') return value.trim() === '';
  return false;
}

@Pipe({ name: 'emptyDash', standalone: true })
export class EmptyDashPipe implements PipeTransform {
  transform<T>(value: T, placeholder = '-'): T | string {
    return isEmptyValue(value) ? placeholder : value;
  }
}
