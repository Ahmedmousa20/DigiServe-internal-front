// #region Imports
import { Component, inject, Input, input, output } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SelectModule } from 'primeng/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { GenericConfirmationPopupModalComponent } from '@/features/generic-confirmation-popup-modal/generic-confirmation-popup-modal.component';

import { TakeDecisionService } from '@/models/shared/Services/take-decision.service ';
import { NoteTemplateService } from '@/models/shared/Services/note-template.Service';

import { NoteTemplate } from '@/models/shared/NoteTemplate ';
import { ReplyMessage } from '@/models/shared/ReplyMessage ';
import { TakeDecision } from '@/models/shared/TakeDecision ';

import { DICISION_ENUM } from '@/enums/Decision ';
import { LanguageService } from '@/services/shared/language.service';
import { ToastService } from '@/services/shared/toast-service.service';
import { Router } from '@angular/router';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { AuthService } from '@/services/auth/auth.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LoggedInUser } from '@/models/auth/logged-in-user';
import { ApplicantInboxRequestModel } from '@/models/services/workshops/new/WorkshopReadModel';
import { LookupService } from '@/services/lookups/Lookup/lookup.service';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { LOOKUP_TYPE_ENUM } from '@/enums/lookup-type-enum';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { TextareaModule } from 'primeng/textarea';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { STATUS_ENUM } from '@/enums/status-enum';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { COOKIE_ENUM } from '@/enums/cookie-enum';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { ProfileService } from '@/services/Login/Profile.service';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { ResponsiblePersonComponent } from '../../../../shared/responsible-person/responsible-person.component';
import { finalize } from 'rxjs';
// #endregion

type CivilDefenseNoteTemplate = { lookupAr: string; lookupEn: string };

@Component({
  selector: 'app-shared-decision-section',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    SelectModule,
    TextareaModule,
    MatDialogModule,
  ],
  templateUrl: './shared-decision-section.component.html',
  styleUrl: './shared-decision-section.component.scss',
})
export class SharedDecisionSectionComponent {
  // #region DI
  private readonly noteTemplateService = inject(LookupService);
  private readonly takeDecisionService = inject(TakeDecisionService);
  readonly langService = inject(LanguageService);
  toastr: ToastService = inject(ToastService);
  translate = inject(TranslateService);
  router = inject(Router);
  permissionService = inject(InboxPermissionService);
  authService = inject(AuthService);
  cookieService = inject(CookieService);
  private readonly dialog = inject(MatDialog);
  private readonly location = inject(Location);
  currentUser?: LoggedInUser;

  // #endregion

  // #region Inputs & Outputs
  isVisible = input<boolean>(true);
  requestNumber = input<string | undefined>();
  @Input() applicationInbox!: ApplicationInboxRequest;
  translationPrefix = input<string>('WORKSHOP_MOD');
  showPickButton = input<boolean>(true);
  // Set to false on pages that already render their own back button
  showBackButton = input<boolean>(true);

  onCancel = output<void>();
  onSubmit = output<TakeDecision>();
  onDecisionChange = output<DICISION_ENUM>();
  // #endregion

  // #region UI State
  Decision = DICISION_ENUM;
  DecisionEnum = DICISION_ENUM;

  selectedDecision: DICISION_ENUM = DICISION_ENUM.Approve;
  upgradeToManager: boolean = false;

  internalMessage: string = '';
  externalMessage: string = '';

  noteTemplates: Lookup[] = [];
  selectedTemplate: Lookup | null = null; // ✅ Changed: Store the entire Lookup object

  // Fixed note templates used only while the request is under civil defense review
  readonly civilDefenseNoteTemplates: CivilDefenseNoteTemplate[] = [
    {
      lookupAr: 'مرفوض لعدم اكتمال شروط التقديم',
      lookupEn: 'Rejected due to incomplete submission requirements',
    },
    {
      lookupAr: 'موافقة مع التحفظ علي بعض البنود',
      lookupEn: 'Approved with reservations on some items',
    },
    {
      lookupAr: 'موافقة',
      lookupEn: 'Approved',
    },
  ];
  selectedCivilDefenseNote: CivilDefenseNoteTemplate | null = null;
  // #endregion

  // #region Lifecycle
  ngOnInit() {
    this.loadTemplates();
  }
  // #endregion

  // #region Templates
  loadTemplates() {
    this.noteTemplateService.GetLookupByLookupTypeId(LOOKUP_TYPE_ENUM.NOTES_TEMPLATES).subscribe({
      next: (res) => {
        this.noteTemplates = res;
      },
      error: (err) => console.error('Failed to load templates', err),
    });
  }

  onTemplateSelect() {
    if (this.selectedTemplate) {
      const content =
        this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
          ? this.selectedTemplate.lookupEn
          : this.selectedTemplate.lookupAr;

      if (content) {
        this.internalMessage = this.internalMessage
          ? `${this.internalMessage}\n${content}`
          : content;
      }
      this.selectedTemplate = null;
    }
  }

  onCivilDefenseNoteSelect() {
    if (!this.selectedCivilDefenseNote) {
      return;
    }

    const content =
      this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
        ? this.selectedCivilDefenseNote.lookupEn
        : this.selectedCivilDefenseNote.lookupAr;

    if (content) {
      // Replace whatever is in the external notes with the newly picked template
      this.externalMessage = content;
    }
    this.selectedCivilDefenseNote = null;
  }
  // #endregion

  // #region Decision Handling
  onDecisionOptionChange(decision: DICISION_ENUM) {
    if (!this.isDecisionAvailable(decision)) {
      return;
    }

    this.selectedDecision = decision;
    this.onDecisionChange.emit(decision);
  }

  cancel() {
    const dialogRef = this.dialog.open(GenericConfirmationPopupModalComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.back();
      }
    });
  }

  // Goes back to the list the request was opened from (e.g. ongoing events),
  // falling back to the pending list when the page was opened directly.
  back() {
    const state = this.location.getState() as { returnUrl?: string } | null;
    this.router.navigateByUrl(state?.returnUrl ?? '/pending-list-container');
  }

  submit() {
    if (!this.requestNumber()) {
      this.toastr.show(this.translate.instant('COMMON.REQUEST_NUMBER_IS_REQUIRED'));
      return;
    }

    if (this.isExternalMessageInvalid()) {
      return;
    }

    if (this.isInternalMessageInvalid()) {
      return;
    }

    // The radio of an unavailable decision is never rendered, but a decision selected
    // before the request moved into civil-defense review must not be submitted.
    if (!this.isDecisionAvailable(this.selectedDecision)) {
      this.selectedDecision = DICISION_ENUM.Approve;
      return;
    }

    const cleanMessage = (s: string) =>
      (s ?? '')
        .trim()
        .replace(/\s+$/g, '');

    const message: ReplyMessage = {
      id: 0,
      internalMessage: cleanMessage(this.internalMessage),
      externalMessage: cleanMessage(this.externalMessage),
    };

    const payload: TakeDecision = {
      requestNumber: this.requestNumber(),
      decision:
        this.selectedDecision === DICISION_ENUM.FinalDecision
          ? DICISION_ENUM.Approve
          : this.selectedDecision,
      finalDecision: this.selectedDecision === DICISION_ENUM.FinalDecision,
      upgradeToManager: this.upgradeToManager,
      message,
    };

    this.onSubmit.emit(payload);

    this.takeDecisionService.takeDecision(payload).subscribe({
      next: () => {
        this.toastr.show(
          'success',
          this.translate.instant('COMMON.SENT_SUCCSSEFULLY'),
          this.translate.instant('COMMON.SENT_SUCCSSEFULLY')
        );
        this.router.navigate(['pending-list-container']);
      },
      error: (err) => console.error('Error submitting decision:', err),
    });
  }
  // #endregion

  // #region Translation Key Helpers
  getTranslationKey(key: string): string {
    return `${this.translationPrefix()}.${key}`;
  }
  // #endregion

  isCivilDefenseReview(): boolean {
    return this.applicationInbox?.fkStatusId === STATUS_ENUM.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE;
  }

  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  /**
   * At AWAITING_FOR_PREVIEW_CIVIL_DEFENSE the workflow gateway only has exits for Approve
   * and ReturnToApplicant; any other decision fails with a 500 from the workflow engine.
   */
  isDecisionAvailable(decision: DICISION_ENUM): boolean {
    if (!this.isCivilDefenseReview()) {
      return true;
    }

    return decision === DICISION_ENUM.Approve || decision === DICISION_ENUM.ReturnToApplicant;
  }

  getReturnForModificationKey(): string {
    const roles = this.cookieService.getUserRole() ?? [];
    if (roles.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING)) {
      return this.getTranslationKey('RETURN_FOR_MODIFICATION_TO_MANAGER');
    }
    return this.getTranslationKey('RETURN_FOR_MODIFICATION');
  }

  getReturnToApplicantKey(): string {
    if (this.isCivilDefenseReview()) {
      return 'COMMON.RETURN_TO_APPLICANT_CIVIL_DEFENSE';
    }
    return this.getTranslationKey('DECISION_RETURN_LABEL');
  }

  canReturnForModification(): boolean {
    return this.permissionService.canReturnForModification(
      this.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  public canTakeFinalApprovalDecision(): boolean {
    return this.permissionService.canTakeFinalApprovalDecision(
      this.applicationInbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  // #region Pick / Assign buttons (moved from PickButtonComponent)
  service = inject(ApplicationInboxRequestService);
  profileService = inject(ProfileService);
  localStorageService = inject(LocalStorageService);
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };

  @Input() showAssign: boolean = true;
  picked = output<string>();
  assigned = output<void>();

  private pickedCache = new Map<string, { userId: string; roleId: string | null }>();
  private pickingSet = new Set<string>();
  private readonly PICKED_STORAGE_KEY = 'binding_list_picked_v1';

  private readonly ROLE_RANK: Record<string, number> = {
    [ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING]: 1,
    [ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT]: 2,
    [ROLES_ENUM.EMPLOYEE_LICENSE]: 3,
  };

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
      this.openPickDialog(this.applicationInbox, employees);
    });
  }

  openPickDialog(model: any, employees: any[]): void {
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
      this.openPickDialog(this.applicationInbox, employees);
    });
  }

  canPick(): boolean {
    return this.permissionService.canPick(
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

  isFinalStatus(statusId: number): boolean {
    return this.permissionService.isFinalStatus(statusId);
  }

  private getCurrentUserMainRoleId(): string | null {
    const roleIds = this.getCurrentUserRoleIds();

    const best = roleIds
      .map((id) => ({ id, rank: this.ROLE_RANK[id] }))
      .filter((x) => x.rank !== undefined)
      .sort((a, b) => a.rank - b.rank)[0];

    return best?.id ?? null;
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

  private persistPicked(requestNumber: string): void {
    try {
      const map = this.getPickedMap();
      map[requestNumber] = true;
      localStorage.setItem(this.PICKED_STORAGE_KEY, JSON.stringify(map));
    } catch { }
  }

  private getPickedMap(): Record<string, boolean> {
    try {
      const raw = localStorage.getItem(this.PICKED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  }
  // #endregion

  isExternalMessageRequired(): boolean {
    return (
      this.selectedDecision === this.DecisionEnum.ReturnToApplicant ||
      this.selectedDecision === this.DecisionEnum.Reject
    );
  }

  isExternalMessageInvalid(): boolean {
    return this.isExternalMessageRequired() && !this.externalMessage?.trim();
  }

  isInternalMessageRequired(): boolean {
    return this.selectedDecision === this.DecisionEnum.ReturnToEmployee;
  }

  isInternalMessageInvalid(): boolean {
    return this.isInternalMessageRequired() && !this.internalMessage?.trim();
  }
}
