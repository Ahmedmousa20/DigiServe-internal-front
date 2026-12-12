import { Enum_Main } from '@/enums/EnumMain/EnumMain';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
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
import { CapabilitiesHeadquarterService } from '@/services/features/linked-account/capabilities-headquarter.service';
import { ServiceService } from '@/services/features/service.service';
import { ProfileService } from '@/services/Login/Profile.service';
import { RegionService } from '@/services/lookups/region.service';
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { EnumValueService } from '@/services/setting/EnumValueService.service';
import { EnumService } from '@/services/setting/process/process.service';
import { CookieService } from '@/services/shared/cookie.service';
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { catchError, forkJoin, map, of, switchMap, take } from 'rxjs';

export const finalOrdersListResolver: ResolveFn<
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
    cities: any;
    regions: any;
    locations: any;
  } | null
> = () => {
  const applicationInboxRequestService = inject(ApplicationInboxRequestService);
  const splitedbycomma = inject(StatusSplitedbycommaService);
  const entityTypeService = inject(EntityTypeService);
  const serviceService = inject(ServiceService);
  const profileService = inject(ProfileService);
  const authService = inject(AuthService);
  const statusScopeService = inject(InboxStatusScopeService);
  const cookieService = inject(CookieService);
  const enumService = inject(EnumService);
  const regionService = inject(RegionService);
  const locationService = inject(CapabilitiesHeadquarterService);
  const enumValueService = inject(EnumValueService);
  const filter = new ApplicationInboxRequestFilter();
  filter.isFinalOrders = true;
  return authService.getUser$().pipe(
    take(1),
    switchMap((user: any) => {
      const allowedStatuses = statusScopeService.getFinalOrdersStatuses();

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
        // request FkCityId is a SubLookup id and FkRegionId a REGION Lookup id — the
        // standalone cities/regions tables are a different id space (admin lookups only)
        cities: regionService.getSubLookupByLookupTypeId(LOOKUP_TYPE_ENUM.REGION),
        regions: regionService.getActiveLookupByLookupTypeId(LOOKUP_TYPE_ENUM.REGION),
        locations: forkJoin([
          enumValueService.GetAllEnumValue(Enum_Main.PERMENANT),
          enumValueService.GetAllEnumValue(Enum_Main.TEMPORARY),
        ]).pipe(map(([permanent, temporary]) => [...permanent, ...temporary])),
      });
    }),
    catchError(() => of(null))
  );
};
