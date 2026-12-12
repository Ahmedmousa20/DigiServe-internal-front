import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { RequestActionLogService } from '@/services/Services/request-action-log/request-action-log.service';
import { LanguageService } from '@/services/shared/language.service';
import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { TableEmptyStateComponent } from '../../../../../../../shared/empty-state/table-empty-state/table-empty-state.component';

@Component({
  selector: 'app-latest-request-decisions',
  imports: [DatePipe, CommonModule, TranslatePipe, TableEmptyStateComponent],
  standalone: true,
  templateUrl: './latest-request-decisions.component.html',
  styleUrl: './latest-request-decisions.component.scss',
})
export class LatestRequestDecisionsComponent implements OnInit {
  service = inject(RequestActionLogService);
  @Input() requestNumber!: any | null;
  lastLog: any | null = null;
  languageService = inject(LanguageService);

  ngOnInit(): void {
    this.getLastLogByRequestNumber();
  }

  getLastLogByRequestNumber() {
    return this.service.getLastLogByRequestNumber(this.requestNumber).subscribe({
      next: (res) => {
        this.lastLog = res?.data;
      },
    });
  }

  getName() {
    return this.lastLog?.requestActionLogAr;
  }

  get applicationActorFullName(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.lastLog?.applicantLastLog?.actorFullNameAr
        : this.lastLog?.applicantLastLog?.actorFullNameEn) || '-'
    );
  }

  get employeeActorFullName(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.lastLog?.employeesLastlog?.actorFullNameAr
        : this.lastLog?.employeesLastlog?.actorFullNameEn) || '-'
    );
  }

  get applicantStatus(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.lastLog?.applicantLastLog?.status?.nameAr
        : this.lastLog?.applicantLastLog?.status?.name) || '-'
    );
  }

  get employeeStatus(): string {
    return (
      (this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC
        ? this.lastLog?.employeesLastlog?.status?.nameAr
        : this.lastLog?.employeesLastlog?.status?.name) || '-'
    );
  }
}
