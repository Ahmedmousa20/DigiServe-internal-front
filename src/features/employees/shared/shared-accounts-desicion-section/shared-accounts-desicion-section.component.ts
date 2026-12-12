import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { switchMap } from 'rxjs';
import { Textarea } from 'primeng/textarea';
import { Select } from 'primeng/select';
import { LinkedAccount } from '@/models/features/orders/linked-account/linked-account ';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { ReplyMessageService } from '@/services/reply-message/reply-message.service';
import { AlertService } from '@/services/shared/alert.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LINKED_ACCOUNT_REQUEST_STATUS } from '@/enums/linked-account-status';
import { DICISION_ENUM } from '@/enums/Decision ';
import { ValidationMessagesComponent } from '../../../../shared/validation-message/validation-message.component';

@Component({
  selector: 'app-shared-accounts-desicion-section',
  imports: [Textarea, Select, FormsModule, ReactiveFormsModule, TranslateModule, ValidationMessagesComponent],
  templateUrl: './shared-accounts-desicion-section.component.html',
  styleUrl: './shared-accounts-desicion-section.component.scss'
})
export class SharedAccountsDesicionSectionComponent {
  @Input() linkedAccount: LinkedAccount | null = null;
  @Output() decisionSubmitted = new EventEmitter<void>();

  private readonly linkedAccountService = inject(LinkedAccountService);
  private readonly replyMessageService = inject(ReplyMessageService);
  private readonly alertsService = inject(AlertService);
  private readonly translateService = inject(TranslateService);
  private readonly cookieService = inject(CookieService);
  private readonly fb = inject(FormBuilder);

  readonly DICISION_ENUM = DICISION_ENUM;
  decision: DICISION_ENUM = DICISION_ENUM.Approve;

  readonly form = this.fb.nonNullable.group({
    notes: [''],
  });

  get notesControl() {
    return this.form.controls.notes;
  }

  get isNotesRequired(): boolean {
    return this.decision !== DICISION_ENUM.Approve;
  }

  // Account linking decisions belong to licensing employees: anyone without the employee role
  // (read-only only, or a manager / general manager with read-only) just views. An employee with
  // the read-only role decides on accounts waiting for linking; the read-only role lets them open
  // the other accounts to view only.
  canTakeDecision(): boolean {
    if (!this.cookieService.isEmployee()) return false;
    if (!this.cookieService.hasReadOnlyRole()) return true;
    return this.linkedAccount?.statusId === LINKED_ACCOUNT_REQUEST_STATUS.WAITING_FOR_LINKED;
  }

  onDecisionChange(): void {
    if (this.isNotesRequired) {
      this.notesControl.setValidators([Validators.required, Validators.pattern(/\S+/)]);
    } else {
      this.notesControl.clearValidators();
    }
    this.notesControl.updateValueAndValidity();
  }

  submit(): void {
    const linkedAccountId = this.linkedAccount?.id;
    if (!linkedAccountId || !this.canTakeDecision()) return;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.decision === DICISION_ENUM.Approve) {
      this.submitDecision(
        linkedAccountId,
        LINKED_ACCOUNT_REQUEST_STATUS.LINKED_ACCOUNT,
        'LINKED_ACCOUNT.LINK_ACCOUNT',
        'LINKED_ACCOUNT.LINK_ACCOUNT_FAILED'
      );
    } else if (this.decision === DICISION_ENUM.Reject) {
      this.submitDecision(
        linkedAccountId,
        LINKED_ACCOUNT_REQUEST_STATUS.CANCELED_ACCOUNT,
        'LINKED_ACCOUNT.UNLINK_ACCOUNT',
        'LINKED_ACCOUNT.UNLINK_ACCOUNT_FAILED'
      );
    } else if (this.decision === DICISION_ENUM.ReturnToEmployee) {
      this.submitDecision(
        linkedAccountId,
        LINKED_ACCOUNT_REQUEST_STATUS.PENDING_COMPLETION_OF_REQUIREMENTS,
        'LINKED_ACCOUNT.RETURN_TO_COMPLETE',
        'LINKED_ACCOUNT.RETURN_TO_COMPLETE_FAILED'
      );
    }
  }

  private submitDecision(
    linkedAccountId: number,
    status: LINKED_ACCOUNT_REQUEST_STATUS,
    successKey: string,
    errorKey: string
  ): void {
    const requestId = this.linkedAccount?.requestId;
    if (!requestId) return;

    this.replyMessageService
      .reply(requestId, this.notesControl.value.trim())
      .pipe(switchMap(() => this.linkedAccountService.updateStatus(linkedAccountId, status)))
      .subscribe({
        next: () => {
          this.alertsService.showSuccessMessage({
            messages: [this.translateService.instant(successKey)],
          });
          this.decisionSubmitted.emit();
        },
        error: () => {
          this.alertsService.showErrorMessage({
            messages: [this.translateService.instant(errorKey)],
          });
        },
      });
  }
}
