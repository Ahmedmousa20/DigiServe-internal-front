import { DICISION_ENUM } from '@/enums/Decision ';
import { inject, Injectable } from '@angular/core';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { AuthService } from '@/services/auth/auth.service';
import { CookieService } from '@/services/shared/cookie.service';
import { COOKIE_ENUM } from '@/enums/cookie-enum';

@Injectable({ providedIn: 'root' })
export class InboxPermissionService {
  private cookieService = inject(CookieService);
  //user = this.usersss.getCookie(COOKIE_ENUM.USER_DATA);

  canPick(item: ApplicationInboxRequest, roles: string[]): boolean {
    if (this.cookieService.hasOnlyReadOnlyRole(roles)) return false;
    // Only licensing users act on requests; other roles (e.g. administrator) can only view
    if (!this.isInternalLicenseUser(roles)) return false;
    if (item.fkStatusId === STATUS_ENUM.PENDING_REQUEST_SELECTION) {
      return true;
    }

    return (
      this.employeeCanPick(item, roles) ||
      this.managerCanPick(item, roles) ||
      this.generalManagerCanPick(item, roles)
    );
  }

  canAssignPick(item: ApplicationInboxRequest, roles: string[]): boolean {
    if (this.cookieService.hasOnlyReadOnlyRole(roles)) return false;
    if (
      item.fkStatusId === STATUS_ENUM.PENDING_REQUEST_SELECTION &&
      !item.fkCurrentAssigneeUserId
    ) {
      return true;
    }
    return false;
  }

  private getCurrentUser(): LoggedInUser | null {
    return this.cookieService.getCookie(COOKIE_ENUM.USER_DATA);
  }

  /**
   * Pick vs. Take Decision is decided by the assignment, never by the status: at
   * AWAITING_FOR_PREVIEW_CIVIL_DEFENSE the pick loops the workflow token back to the same
   * task, so fkStatusId is the same before and after the pick.
   * Ids are compared case-insensitively because the backend lowercases them on some paths
   * and not on others.
   * RETURNED_TO_THE_ORGANIZER_TO_CORRECT_THE_CIVIL_DEFENSE_REQUIREMENTS (28) is deliberately
   * left out of every pick/decide list: the request is with the applicant then, so staff only
   * view it. It comes back to staff as AWAITING_FOR_PREVIEW_CIVIL_DEFENSE once re-attached.
   */
  private isAssignedToCurrentUser(item: ApplicationInboxRequest): boolean {
    const assigneeUserId = (item?.fkCurrentAssigneeUserId ?? '').trim().toLowerCase();
    const currentUserId = (this.getCurrentUser()?.userId ?? '').trim().toLowerCase();

    return assigneeUserId.length > 0 && currentUserId.length > 0 && assigneeUserId === currentUserId;
  }

  private employeeCanPick(item: ApplicationInboxRequest, roles: string[]): boolean {
    return (
      roles.includes(ROLES_ENUM.EMPLOYEE_LICENSE) &&
      (item.fkStatusId === STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_FOR_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE) &&
      !this.isAssignedToCurrentUser(item)
    );
  }

  private managerCanPick(item: ApplicationInboxRequest, roles: string[]): boolean {
    return (
      roles.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT) &&
      (item.fkStatusId === STATUS_ENUM.AWAITING_MANAGER_DECISION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_GENERAL_MANAGER_DECISION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_AFTER_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_FOR_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE) &&
      !this.isAssignedToCurrentUser(item)
    );
  }

  // RETURNED_FOR_MODIFICATION_TO_MANAGER (31): the request sits on the licensing manager's task,
  // so the general manager can take it over like AWAITING_MANAGER_DECISION.
  private generalManagerCanPick(item: ApplicationInboxRequest, roles: string[]): boolean {
    return (
      roles.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING) &&
      (item.fkStatusId === STATUS_ENUM.AWAITING_GENERAL_MANAGER_DECISION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_MANAGER_DECISION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_AFTER_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_FOR_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_FOR_MODIFICATION_TO_MANAGER ||
        item.fkStatusId === STATUS_ENUM.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE) &&
      !this.isAssignedToCurrentUser(item)
    );
  }

  /* ================= DECIDE ================= */

  canDecide(item: ApplicationInboxRequest, roles: string[]): boolean {
    if (this.cookieService.hasOnlyReadOnlyRole(roles)) return false;
    return (
      (!this.canPick(item, roles) && this.employeeCanDecide(item, roles)) ||
      this.managerCanDecide(item, roles) ||
      this.generalManagerCanDecide(item, roles)
    );
  }

  private employeeCanDecide(item: ApplicationInboxRequest, roles: string[]): boolean {
    return (
      roles.includes(ROLES_ENUM.EMPLOYEE_LICENSE) &&
      (item.fkStatusId === STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_FOR_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE) &&
      this.isAssignedToCurrentUser(item)
    );
  }

  private managerCanDecide(item: ApplicationInboxRequest, roles: string[]): boolean {
    return (
      roles.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT) &&
      (item.fkStatusId === STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_MANAGER_DECISION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_FOR_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_FOR_MODIFICATION_TO_MANAGER ||
        item.fkStatusId === STATUS_ENUM.RETURNED_AFTER_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE) &&
      this.isAssignedToCurrentUser(item)
    );
  }

  private generalManagerCanDecide(item: ApplicationInboxRequest, roles: string[]): boolean {
    return (
      roles.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING) &&
      (item.fkStatusId === STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_MANAGER_DECISION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_GENERAL_MANAGER_DECISION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_FOR_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.RETURNED_AFTER_MODIFICATION ||
        item.fkStatusId === STATUS_ENUM.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE) &&
      this.isAssignedToCurrentUser(item)
    );
  }

  public canReturnForModification(item: ApplicationInboxRequest, roles: string[]): boolean {
    if (this.cookieService.hasOnlyReadOnlyRole(roles)) return false;
    if (
      roles.includes(
        ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING || ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT
      )
    ) {
      return (
        (item.managerLicenceUserId !== null && item.managerLicenceUserId!.trim().length > 0) ||
        (item.employeeUserId !== null && item.employeeUserId!.trim().length > 0)
      );
    }

    if (roles.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT)) {
      return item.employeeUserId !== null && item.employeeUserId!.trim().length > 0;
    }

    return !roles.includes(ROLES_ENUM.EMPLOYEE_LICENSE);
  }

  public canTakeFinalApprovalDecision(item: ApplicationInboxRequest, roles: string[]): boolean {
    if (this.cookieService.hasOnlyReadOnlyRole(roles)) return false;
    return (
      (item.fkStatusId == STATUS_ENUM.AWAITING_MANAGER_DECISION ||
        item.fkStatusId == STATUS_ENUM.RETURNED_AFTER_MODIFICATION) &&
      roles.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT)
    );
  }

  public isFinalStatus(statusId: number): boolean {
    return (
      statusId === STATUS_ENUM.LICENSE_ISSUED ||
      statusId === STATUS_ENUM.REQUEST_REJECTED ||
      statusId === STATUS_ENUM.CANCELED_REQUEST ||
      statusId === STATUS_ENUM.PENDING_INVOICE_PAYMENT ||
      statusId === STATUS_ENUM.AWAITING_FOR_INVOICE_PAYMENT
    );
  }
  public isInternalLicenseUser(roles: string[]): boolean {
    return (
      roles.includes(ROLES_ENUM.EMPLOYEE_LICENSE) ||
      roles.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT) ||
      roles.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING)
    );
  }

  public isAdminUser(roles: string[]): boolean {
    return roles.includes(ROLES_ENUM.ADMINISTRATOR);
  }
}
