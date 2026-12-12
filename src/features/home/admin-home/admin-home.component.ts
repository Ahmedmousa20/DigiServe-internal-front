import { ApplicantInboxRequestStatistics } from '@/models/home/applicant-inbox-request-statistics';
import { ResponseData } from '@/models/shared/response/response-data';
import { ApplicantInboxRequestStatisticsService } from '@/services/home/applicant-inbox-request-statistics.service ';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-admin-home',
  imports: [TranslateModule, RouterModule],
  templateUrl: './admin-home.component.html',
  styleUrl: './admin-home.component.scss',
})
export class AdminHomeComponent {
  //#region  Services & Dependencies
  statisticsService = inject(ApplicantInboxRequestStatisticsService);
  private route = inject(ActivatedRoute);
  //#endregion

  //#region  Signals / State Variables
  myTasksCount = signal(0);
  decisionLogCount = signal(0);
  linkedAccountCount = signal(0);
  //#endregion

  //#region  Lifecycle Hooks
  ngOnInit(): void {
    // this.loadStatisticsFromResolver();
  }
  //#endregion

  //#region  Methods
  loadStatisticsFromResolver(): void {
    this.route.data.subscribe({
      next: (data) => {
        const response: ResponseData<ApplicantInboxRequestStatistics> = data['statistics'];

        if (response?.data) {
          const stats = response.data;
          this.myTasksCount.set(stats.myTasksCount);
          this.decisionLogCount.set(stats.decisionLogCount);
          this.linkedAccountCount.set(stats.manageLinkedAccountCount);
        }
      },
      error: (err) => console.error('Error loading resolver data:', err),
    });
  }
  //#endregion
}
