import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { LINKED_ACCOUNT_STATUS_ENUM } from '@/enums/linked-account-enum';
import { ApplicantInboxRequestStatistics } from '@/models/home/applicant-inbox-request-statistics';
import { ApplicantInboxRequestStatisticsService } from '@/services/home/applicant-inbox-request-statistics.service ';
import { ResponseData } from '@/models/shared/response/response-data';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { CookieService } from '@/services/shared/cookie.service';

export const applicantInboxRequestStatisticsResolver: ResolveFn<
  ResponseData<ApplicantInboxRequestStatistics>
> = (route: ActivatedRouteSnapshot) => {
  const service = inject(ApplicantInboxRequestStatisticsService);
  const statusScopeService = inject(InboxStatusScopeService);
  const cookieService = inject(CookieService);

  const roleIds = cookieService.getUserRole();
  const allowedStatuses = statusScopeService.getStatusesByRoles(roleIds);

  //  default linked status
  const linkedStatusId = LINKED_ACCOUNT_STATUS_ENUM.WAITING_FOR_LINKED;

  //  return observable that Angular will resolve before component loads
  return service.getStatistics(allowedStatuses, linkedStatusId);
};
