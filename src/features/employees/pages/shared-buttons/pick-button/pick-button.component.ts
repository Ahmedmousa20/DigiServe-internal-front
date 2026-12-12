import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';
import { HighestRoleResult, ROLE_RANK, ROLES_ENUM } from '@/enums/roles-enum';
import { STATUS_ENUM } from '@/enums/status-enum';
import { BaseLookupModel } from '@/features/admin/lookups/base-lookup-model';
import { EntityType } from '@/model-interceptors/master/service';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { ApplicationInboxRequestFilter } from '@/models/features/applicationInboxRequest/applicationInboxRequest-filter';
import { userProfile } from '@/models/features/Login/Profile';
import { StatusSplitedbycommaService } from '@/models/shared/Services/splited-by-comma.service';
import { AuthService } from '@/services/auth/auth.service';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { ServiceService } from '@/services/features/service.service';
import { ProfileService } from '@/services/Login/Profile.service';
import { EntityTypeService } from '@/services/setting/entity-type.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { ToastService } from '@/services/shared/toast-service.service';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { finalize } from 'rxjs';
import { ResponsiblePersonComponent } from '../../../../../shared/responsible-person/responsible-person.component';
import { MatDialog } from '@angular/material/dialog';
import { DIALOG_ENUM } from '@/enums/dialog-enum';

@Component({
  selector: 'app-pick-button',
  imports: [CommonModule, TranslateModule],
  templateUrl: './pick-button.component.html',
  styleUrl: './pick-button.component.scss',
})
export class PickButtonComponent {
  //#region variables
  @Input() applicationInbox!: any;
  @Input() showAssign: boolean = true;
  @Output() picked = new EventEmitter<string>();
  @Output() assigned = new EventEmitter<void>();

  statuses: BaseLookupModel[] = [];
  services: BaseLookupModel[] = [];
  responsibleUsers: userProfile[] = [];
  entityTypes: EntityType[] = [];
  filterModel: ApplicationInboxRequestFilter = new ApplicationInboxRequestFilter();
  isPicking = false;
  currentUser?: LoggedInUser;

  //#region injects
  service = inject(ApplicationInboxRequestService);
  splitedbycomma = inject(StatusSplitedbycommaService);
  entityTypeService = inject(EntityTypeService);
  serviceService = inject(ServiceService);
  profileService = inject(ProfileService);
  authService = inject(AuthService);
  localStorageService = inject(LocalStorageService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  cookieService = inject(CookieService);
  permissionService = inject(InboxPermissionService);
  toastr: ToastService = inject(ToastService);
  translate = inject(TranslateService);
  dialog = inject(MatDialog);
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  x: any = 5;
  //#endregion
  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.currentUser = this.authService.getCurrentUser();
  }
  // ✅ keep your maps/sets (old logic intact)
  private pickedCache = new Map<string, { userId: string; roleId: string | null }>();
  private pickingSet = new Set<string>();

  // ✅ NEW: persist picked requests per user (fix refresh)
  private readonly PICKED_STORAGE_KEY = 'binding_list_picked_v1';
  //#endregion

  /* =========================
        PICK / TAKE DECISION ONLY
       ========================= */

  pick() {
    const key = this.applicationInbox.requestNumber;
    if (!key) return;
    if (this.pickingSet.has(key)) return;

    this.pickingSet.add(key);

    this.service
      .pick(this.applicationInbox.requestNumber as any)
      .pipe(finalize(() => this.pickingSet.delete(key)))
      .subscribe({
        next: () => {
          this.pickedCache.set(key, { userId: '__ME__', roleId: this.getCurrentUserMainRoleId() });
          this.persistPicked(key);

          this.toastr.show(
            'success',
            this.translate.instant('COMMON.PICKED_SUCCESSFULLY'),
            this.translate.instant('COMMON.PICKED_SUCCESSFULLY')
          );

          // this.picked.emit(String(key));
          const currentUrl = this.router.url;

          if (currentUrl.includes('pending-list-container')) {
            this.picked.emit(String(key));
          } else {
            const url = this.router.url;
            this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
              this.router.navigateByUrl(url);
            });
          }
        },
        error: (err: unknown) => {
          this.toastr.show(
            'error',
            this.translate.instant('COMMON.PICK_ERROR'),
            this.translate.instant('COMMON.PICK_ERROR')
          );
        },
      });
  }

  assignPick() {
    this.profileService.getEmployeeUsers('').subscribe((employees: any) => {
      this.openDialog(this.applicationInbox, employees);
    });
  }
  openDialog(model: any, employees: any[]): void {
    // pass the static primary key to the modal via dialog data
    const dialogRef = this.dialog.open(ResponsiblePersonComponent as any, {
      ...this.dialogSize,
      disableClose: true,
      data: { model, employees },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const currentUrl = this.router.url;

        if (currentUrl.includes('pending-list-container')) {
          this.assigned.emit();
        } else {
          const url = this.router.url;
          this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigateByUrl(url);
          });
        }
      }
    });
  }

  reAssignPick() {
    let userId = this.applicationInbox?.fkCurrentAssigneeUserId ?? '';
    this.profileService.getEmployeeUsers(userId).subscribe((employees: any) => {
      this.openDialog(this.applicationInbox, employees);
    });
  }

  canTakeDecision(item: any): boolean {
    const key = this.applicationInbox.requestNumber;
    if (!key) return false;

    // ✅ same session
    if (this.pickedCache.get(key)?.userId === '__ME__') return true;

    // ✅ after refresh/relogin (persisted)
    if (this.isPickedPersisted(key)) return true;

    // ✅ if backend returns pickedByUserId later
    const myId = this.getCurrentUserId();
    const pickedByUserId = this.getItemPickedByUserId(item as any);
    return !!myId && !!pickedByUserId && String(pickedByUserId) === String(myId);
  }

  canPick(): boolean {
    return this.permissionService.canPick(
      this.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }
  canAssignPick(): boolean {
    return (
      this.showAssign &&
      this.canPick() &&
      !this.isFinalStatus(this.applicationInbox.fkStatusId) &&
      this.permissionService.canAssignPick(
        this.applicationInbox,
        this.cookieService.getUserRole() ?? []
      ) &&
      (this.cookieService.isManager() || this.cookieService.isGeneralManager())
    );
  }

  canReAssignPick(): boolean {

    const managerReAssign =
      this.showAssign &&
      !this.canAssignPick() &&
      !this.isFinalStatus(this.applicationInbox.fkStatusId) &&
      !this.canDecide() &&
      (this.cookieService.isManager() || this.cookieService.isGeneralManager());

    // Employee: can re-assign only if he picked the request (assigned to him) and can decide on it
    const employeeReAssign =
      this.showAssign &&
      !this.isFinalStatus(this.applicationInbox.fkStatusId) &&
      this.cookieService.isEmployee() &&
      this.canDecide();

    return managerReAssign || employeeReAssign;
  }

  canEmployeePick() { }
  isPickingRow(item: any): boolean {
    const key = this.applicationInbox.requestNumber;
    return !!key && this.pickingSet.has(key);
  }

  /* =========================
        ROLE/RANK (3 roles only)
       ========================= */

  private readonly ROLE_RANK: Record<string, number> = {
    [ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING]: 1,
    [ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT]: 2,
    [ROLES_ENUM.EMPLOYEE_LICENSE]: 3,
  };

  private getCurrentUserMainRoleId(): string | null {
    const roleIds = this.getCurrentUserRoleIds();

    const best = roleIds
      .map((id) => ({ id, rank: this.ROLE_RANK[id] }))
      .filter((x) => x.rank !== undefined)
      .sort((a, b) => a.rank - b.rank)[0];

    return best?.id ?? null;
  }

  private getCurrentUserRank(): number {
    const ranks = this.getCurrentUserRoleIds()
      .map((id) => this.ROLE_RANK[id])
      .filter((r) => r !== undefined);

    return ranks.length ? Math.min(...ranks) : Number.MAX_SAFE_INTEGER;
  }

  private getCurrentUserRoleIds(): string[] {
    const raw = this.localStorageService.get(LOCALSTORAGE_ENUM.ROLES);
    const roles = Array.isArray(raw) ? raw : JSON.parse(raw ?? '[]');
    const ids = roles.map((r: any) => r.id).filter(Boolean);

    // fallback from cookie (refresh cases)
    if (ids.length) return ids;

    const cookieRaw = this.cookieService.getCookie(COOKIE_ENUM.USER_DATA);
    if (!cookieRaw) return [];

    try {
      const parsed = JSON.parse(decodeURIComponent(cookieRaw));
      const rolesCookie = Array.isArray(parsed?.roles) ? parsed.roles : [];
      return rolesCookie.map((r: any) => (typeof r === 'string' ? r : r?.id)).filter(Boolean);
    } catch {
      return [];
    }
  }

  private getCurrentUserId(): string | null {
    const user = this.authService.getCurrentUser();
    return user?.userId ? String(user.userId) : null;
  }

  getHighestRoleId(): ROLES_ENUM | null {
    const userRoles = this.cookieService.getUserRole() as ROLES_ENUM[] | null;

    if (!userRoles || userRoles.length === 0) return null;

    return userRoles.reduce((highest, current) => {
      const highestRank = ROLE_RANK[highest] ?? Number.MAX_SAFE_INTEGER;
      const currentRank = ROLE_RANK[current] ?? Number.MAX_SAFE_INTEGER;

      return currentRank > highestRank ? current : highest;
    });
  }

  /* =========================
      PICKED persistence (refresh)
     ========================= */

  private persistPicked(requestNumber: string): void {
    try {
      const map = this.getPickedMap();
      map[requestNumber] = true;
      localStorage.setItem(this.PICKED_STORAGE_KEY, JSON.stringify(map));
    } catch { }
  }

  private isPickedPersisted(requestNumber: string): boolean {
    try {
      const map = this.getPickedMap();
      return !!map[requestNumber];
    } catch {
      return false;
    }
  }

  private getPickedMap(): Record<string, boolean> {
    try {
      const raw = localStorage.getItem(this.PICKED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  }
  /* =========================
      backend field mappers (safe)
     ========================= */

  private getItemPickedByUserId(item: any): string | null {
    const v =
      item?.pickedByUserId ??
      item?.pickedBy?.userId ??
      item?.pickedByUser?.id ??
      item?.pickedByUserID ??
      item?.pickedByUserIdValue;
    return v != null ? String(v) : null;
  }

  /**
   * ✅ CHANGE ONLY HERE:
   * statuses depend on role (your requirement)
   */
  get status(): number[] {
    const myRank = this.getCurrentUserRank();

    // EmpLic: selection + responsible
    if (myRank === this.ROLE_RANK[ROLES_ENUM.EMPLOYEE_LICENSE]) {
      return [STATUS_ENUM.PENDING_REQUEST_SELECTION, STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION];
    }

    // ManLic: selection + responsible + manager
    if (myRank === this.ROLE_RANK[ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT]) {
      return [
        STATUS_ENUM.PENDING_REQUEST_SELECTION,
        STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION,
        STATUS_ENUM.AWAITING_MANAGER_DECISION,
      ];
    }

    // General Director: all
    return [
      STATUS_ENUM.PENDING_REQUEST_SELECTION,
      STATUS_ENUM.AWAITING_RESPONSIBLE_DECISION,
      STATUS_ENUM.AWAITING_MANAGER_DECISION,
    ];
  }

  isFinalStatus(statusId: number): boolean {
    return this.permissionService.isFinalStatus(statusId);
  }
}
