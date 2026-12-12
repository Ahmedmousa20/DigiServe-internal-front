import { Router } from '@angular/router';
import { inject, Injectable } from '@angular/core';
import { REQUEST_PROCESS_TYPE_ENUM } from '@/enums/request-process-type-enum';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { CookieService } from '@/services/shared/cookie.service';
import { ROLES_ENUM } from '@/enums/roles-enum';

@Injectable({ providedIn: 'root' })
export class DynamicNavigationService {
  private router = inject(Router);
  private cookieService = inject(CookieService);
  //roles = this.cookieService.getUserRole() ?? [];
  //roles: ROLES_ENUM[] = this.cookieService.getUserRole();
  get roles(): ROLES_ENUM[] {
    return this.cookieService.getUserRole();
  }
  /**
   * Navigate dynamically based on serviceId, processId, and statusId
   * @param item Single request item from API
   * @param fallbackProcessId Used when the item does not carry a processId (e.g. live events)
   */
  navigate(item: any, fallbackProcessId?: REQUEST_PROCESS_TYPE_ENUM) {
    const serviceId = Number(item?.fkServiceId);
    const processId = Number(item?.processId ?? fallbackProcessId);
    const reqNo = item?.requestNumber;

    // visa attestation requests share one details page whatever the parent service is
    if (processId === REQUEST_PROCESS_TYPE_ENUM.VISA_ATTESTATION) {
      this.router.navigate(['/visa-list-details', serviceId, reqNo]);
      return;
    }

    let route = '404';
    switch (serviceId) {
      case SERVICE_TYPE_ENUM.WORKSHOP:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `workshop-request-decision/${reqNo}`,
          modificationRoute: `licensing-officer-edit-request/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      case SERVICE_TYPE_ENUM.CONFERENCE:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `conference-request/${reqNo}`,
          modificationRoute: `conference-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      case SERVICE_TYPE_ENUM.FORUM:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `forum-request/${reqNo}`,
          modificationRoute: `forum-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;

      case SERVICE_TYPE_ENUM.INFORMATIVE:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `informative-decision/${reqNo}`,
          modificationRoute: `informative-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      case SERVICE_TYPE_ENUM.GATHERING:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `gathering-request-decision/${reqNo}`,
          modificationRoute: `gathering-licensing-officer-edit-request/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      case SERVICE_TYPE_ENUM.LECTURE:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `lecture-request-decision/${reqNo}`,
          modificationRoute: `lecture-licensing-officer-edit-request/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      case SERVICE_TYPE_ENUM.INTERNSHIP:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `internship-request-decision/${reqNo}`,
          modificationRoute: `internship-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;

      case SERVICE_TYPE_ENUM.COMMERCIAL:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `commercial-request-decision/${reqNo}`,
          modificationRoute: `commercial-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;

      case SERVICE_TYPE_ENUM.CONSUMPTIVE:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `consumptive-request-decision/${reqNo}`,
          modificationRoute: `consumptive-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      case SERVICE_TYPE_ENUM.ACCOMPANYING_COMMERCIAL:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `accompanying-commercial-request-decision/${reqNo}`,
          modificationRoute: `accompanying-commercial-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      case SERVICE_TYPE_ENUM.ACCOMPANYING_CONSUMPTIVE:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `accompanying-consumptive-request-decision/${reqNo}`,
          modificationRoute: `accompanying-consumptive-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      case SERVICE_TYPE_ENUM.SEMINAR:
        route = this.getRouteByProcess({
          processId,
          reqNo,
          newRoute: `seminar-request-decision/${reqNo}`,
          modificationRoute: `seminar-modification-request-decision/${reqNo}`,
          cancellationRoute: `cancle-request/${serviceId}/${reqNo}`,
        });
        break;
      default:
        route = '404';
        break;
    }

    // returnUrl lets the details page send the user back to the list it was opened from
    this.router.navigate([route], { state: { returnUrl: this.router.url } });
  }

  private getRouteByProcess(params: {
    processId: number;
    reqNo: any;
    newRoute: string;
    modificationRoute: string;
    cancellationRoute: string;
  }) {
    switch (params.processId) {
      case REQUEST_PROCESS_TYPE_ENUM.NEW:
        return params.newRoute;

      case REQUEST_PROCESS_TYPE_ENUM.MODIFICATION:
        return params.modificationRoute;

      case REQUEST_PROCESS_TYPE_ENUM.CANCELLATION:
        return params.cancellationRoute;

      default:
        return '404';
    }
  }
  gotToHomeRoute(): string {
    if (this.roles.includes(ROLES_ENUM.ADMINISTRATOR)) {
      return 'admin-home';
    } else if (this.roles.includes(ROLES_ENUM.EMPLOYEE_LICENSE)) {
      return 'officer-home';
    } else if (this.roles.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT)) {
      return 'officer-home';
    } else if (this.roles.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING)) {
      return 'officer-home';
    } else if (this.roles.includes(ROLES_ENUM.READ_ONLY_USER)) {
      return 'officer-home';
    } else if (this.roles.includes(ROLES_ENUM.EXTEND_INVOICES_USER)) {
      return 'officer-home';
    } else if (this.roles.includes(ROLES_ENUM.UPDATE_ACCOUNTS_DATA_USER)) {
      return 'officer-home';
    } else {
      return '404';
    }
  }
}
