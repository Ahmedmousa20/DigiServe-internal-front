import { Component, Inject, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AccordionModule } from 'primeng/accordion';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { AlertService } from '@/services/shared/alert.service';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { EventReportService } from '@/services/event-report/event-report.service';
import { EventReportWrapper } from '@/models/services/event-report/event-report-wrapper';
import { DatePipe } from '@angular/common';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';

@Component({
  selector: 'app-report-after-event-modal',
  imports: [DatePipe, AccordionModule, TranslateModule],
  templateUrl: './report-after-event-modal.component.html',
  styleUrl: './report-after-event-modal.component.scss',
})
export class ReportAfterEventModalComponent {
  requestNumber!: string;
  reportData?: EventReportWrapper;
  alertService = inject(AlertService);
  langService = inject(LanguageService);
  fkServiceId?: number;
  SERVICES_ENUM = SERVICE_TYPE_ENUM;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { requestNumber: string; fkServiceId: number },
    private dialogRef: MatDialogRef<ReportAfterEventModalComponent>,
    private eventReportService: EventReportService
  ) {
    debugger
    this.requestNumber = data?.requestNumber ?? '';
    this.fkServiceId = data?.fkServiceId ?? null;

  }

  ngOnInit(): void {
    this.getEventReportByRequestNumber();
  }
  private getEventReportByRequestNumber() {
    if (this.requestNumber) {
      this.eventReportService.getEventReportByRequestNumber(this.requestNumber).subscribe({
        next: (res: any) => {
          this.reportData = res.data;
        },
        error: (err) => {
          console.error('Error fetching event report:', err);
        },
      });
    }
  }
  close() {
    this.dialogRef.close(DIALOG_ENUM.CANCEL);
  }

  IsCurrentLangEnglish(): any {
    const isEnglish = this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
    return isEnglish;
  }
}
