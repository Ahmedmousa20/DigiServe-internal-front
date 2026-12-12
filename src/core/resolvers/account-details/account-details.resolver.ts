import { ROLES_ENUM } from '@/enums/roles-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ApplicationInboxRequestFilter } from '@/models/features/applicationInboxRequest/applicationInboxRequest-filter';
import { PaginationParams } from '@/models/shared/pagination-params';
import { PaginatedList } from '@/models/shared/response/paginated-list';
import { StatusSplitedbycommaService } from '@/models/shared/Services/splited-by-comma.service';
import { AuthService } from '@/services/auth/auth.service';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { InboxStatusScopeService } from '@/services/features/application-inbox-request/inbox-status-scope.service';
import { ServiceService } from '@/services/features/service.service';
import { ProfileService } from '@/services/Login/Profile.service';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { EnumService } from '@/services/setting/process/process.service';
import { CookieService } from '@/services/shared/cookie.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { catchError, forkJoin, of, switchMap, take } from 'rxjs';

export const accountDetailsResolver: ResolveFn<
  {
    user: any;
    statuses: any;
    entityType: any;
    services: any;
    empUsers: any;
    managerUsers: any;
    generalManagerUsers: any;
    bindingList: PaginatedList<ApplicationInboxRequest>;
    processOptions: any;
  } | null
> = (route: ActivatedRouteSnapshot) => {
  const applicationInboxRequestService = inject(ApplicationInboxRequestService);
  const splitedbycomma = inject(StatusSplitedbycommaService);
  const entityTypeService = inject(EntityTypeService);
  const serviceService = inject(ServiceService);
  const profileService = inject(ProfileService);
  const authService = inject(AuthService);
  const statusScopeService = inject(InboxStatusScopeService);
  const enumService = inject(EnumService);
  const linkedAccountService = inject(LinkedAccountService);

  const filter = new ApplicationInboxRequestFilter();
  // No `visible` filter: that flag means "removed from an employee's task list", and the
  // account's request history must still list those requests.
  const linkedAccountId = route.paramMap.get('id');
  filter.fkLinkedAccountId = +linkedAccountId!;

  return authService.getUser$().pipe(
    take(1),
    switchMap((user: any) => {
      const allowedStatuses = statusScopeService.getAllStatuses();
      filter.applicantUnderProcessingStatusIds = allowedStatuses;
      return forkJoin({
        user: of(user),
        bindingList: applicationInboxRequestService.loadPaginated(new PaginationParams(), {
          ...filter,
        }),
        statuses: splitedbycomma.getStatusOptions(allowedStatuses),
        entityType: entityTypeService.load(),
        services: serviceService.load(),
        empUsers: profileService.getUsersByRoleIds([ROLES_ENUM.EMPLOYEE_LICENSE]),
        managerUsers: profileService.getUsersByRoleIds([
          ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT,
        ]),
        generalManagerUsers: profileService.getUsersByRoleIds([
          ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING,
        ]),
        processOptions: enumService.getProcessOptions(),
        linkedAccountData : linkedAccountService.getEntityAccountDetails(+linkedAccountId!)
      });
    }),
    catchError(() => of(null))
  );
};
