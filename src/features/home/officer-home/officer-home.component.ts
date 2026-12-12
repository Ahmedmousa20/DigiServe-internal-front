import { LINKED_ACCOUNT_STATUS_ENUM } from '@/enums/linked-account-enum';
import { ApplicantInboxRequestStatistics } from '@/models/home/applicant-inbox-request-statistics';
import { PaginationParams } from '@/models/shared/pagination-params';
import { ResponseData } from '@/models/shared/response/response-data';
import { ApplicantInboxRequestStatisticsService } from '@/services/home/applicant-inbox-request-statistics.service ';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { CookieService } from '@/services/shared/cookie.service';
import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLinkWithHref } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-officer-home',
  imports: [TranslateModule, RouterLinkWithHref, CommonModule],
  templateUrl: './officer-home.component.html',
  styleUrl: './officer-home.component.scss',
})
export class OfficerHomeComponent {
  statisticsService = inject(ApplicantInboxRequestStatisticsService);
  private route = inject(ActivatedRoute);
  private cookieService = inject(CookieService);
  private linkedAccountService = inject(LinkedAccountService);

  myTasksCount = signal(0);
  decisionLogCount = signal(0);
  linkedAccountCount = signal(0);
  finalRequestsCount = signal(0);
  ngOnInit(): void {
    this.loadStatisticsFromResolver();
    if (this.hasReadOnlyRole()) {
      this.loadReadOnlyLinkedAccountCount();
    }
  }

  // Holders of the read-only role see all linked accounts in the management page, not only the
  // ones waiting for linking that the statistics count - take the total from the same list call
  private loadReadOnlyLinkedAccountCount(): void {
    const paginationParams = new PaginationParams();
    paginationParams.pageSize = 1;
    this.linkedAccountService.loadLinkedAccountsPaginated(paginationParams).subscribe({
      next: (response) => this.linkedAccountCount.set(response.paginationInfo?.totalItems ?? 0),
      error: (err) => console.error('Error loading linked accounts count:', err),
    });
  }

  loadStatisticsFromResolver(): void {
    this.route.data.subscribe({
      next: (data) => {
        const response: ResponseData<ApplicantInboxRequestStatistics> = data['statistics'];

        if (response?.data) {
          const stats = response.data;

          this.myTasksCount.set(stats.myTasksCount);
          this.decisionLogCount.set(stats.decisionLogCount);
          this.linkedAccountCount.set(stats.manageLinkedAccountCount);
          this.finalRequestsCount.set(stats.finalRequestsCount);
        }
      },
      error: (err) => console.error('Error loading resolver data:', err),
    });
  }

  isEmployee(): boolean {
    return this.cookieService.isEmployee();
  }

  // Read-only is the user's only job: they get the view-only cards and titles
  hasOnlyReadOnlyRole(): boolean {
    return this.cookieService.hasOnlyReadOnlyRole();
  }

  // The user has the read-only role, alone or with another role: they see its extra cards
  hasReadOnlyRole(): boolean {
    return this.cookieService.hasReadOnlyRole();
  }

  // Extend invoices users only see the extend expired invoice card
  isExtendInvoicesUser(): boolean {
    return this.cookieService.isExtendInvoicesUser();
  }

  // The extend expired invoice card is shown to holders of the extend invoices role only
  canExtendInvoices(): boolean {
    return this.cookieService.canExtendInvoices();
  }

  // Update accounts data users only see the update accounts data card
  isUpdateAccountsDataUser(): boolean {
    return this.cookieService.isUpdateAccountsDataUser();
  }

  // The update accounts data card is shown to holders of the update accounts data role only
  canUpdateAccountsData(): boolean {
    return this.cookieService.canUpdateAccountsData();
  }
}
