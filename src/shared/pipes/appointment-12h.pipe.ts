import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'time12h', standalone: true })
export class Time12hPipe implements PipeTransform {
  transform(value: string | null | undefined, showSeconds = true): string {
    if (!value) return '';

    // Accept "HH:mm" or "HH:mm:ss"
    const parts = value.trim().split(':');
    if (parts.length < 2) return '';

    const hh = Number(parts[0]);
    const mm = Number(parts[1]);
    const ss = parts.length >= 3 ? Number(parts[2]) : 0;

    if ([hh, mm, ss].some(n => Number.isNaN(n))) return '';
    if (hh < 0 || hh > 23 || mm < 0 || mm > 59 || ss < 0 || ss > 59) return '';

    const isPM = hh >= 12;
    const hour12 = (hh % 12) === 0 ? 12 : (hh % 12);

    const pad2 = (n: number) => String(n).padStart(2, '0');

    const time =
      `${pad2(hour12)}:${pad2(mm)}` + (showSeconds ? `:${pad2(ss)}` : '');

    return `${time} ${isPM ? 'PM' : 'AM'}`;
  }
}
