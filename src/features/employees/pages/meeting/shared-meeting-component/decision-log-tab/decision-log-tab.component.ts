import { ReactiveFormsModule } from '@angular/forms';
import { BooleanOption } from './../../../../../../core/enums/boolean-option-enum';
// decision-log-tab.component.ts
import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { CancelRequestNotesModalComponent } from './cancel-request-notes-modal/cancel-request-notes-modal.component';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageService } from '@/services/shared/language.service';
import { RequestActionLogEnum } from '@/enums/request-action-log';

@Component({
  selector: 'app-decision-log-tab',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './decision-log-tab.component.html',
  styleUrl: './decision-log-tab.component.scss',
})
export class DecisionLogTabComponent {
  @Input() logs: RequestActionLog[] | undefined = [];

  private dialog = inject(MatDialog);
  readonly langService = inject(LanguageService);
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };

  openNotes(item: RequestActionLog): void {
    this.dialog
      .open(CancelRequestNotesModalComponent, {
        ...this.dialogSize,
        data: {
          internalMessage: item?.internalMessage ?? '',
          externalMessage: item?.externalMessage ?? '',
        },
      })
      .afterClosed()
      .subscribe();
  }
  // Show the link whenever the entry carries notes, whatever its action type
  // (a fixed action-id list missed new types such as "approved after modification").
  canOpenNotes(currentLog: RequestActionLog): boolean {
    const notesActionIds = [
      RequestActionLogEnum.RequestSubmitted,
      RequestActionLogEnum.RequestRejected,
      RequestActionLogEnum.RequestCanceled,
      RequestActionLogEnum.ReturnedToApplicant,
      RequestActionLogEnum.RequestReturnedToApplicant,
      RequestActionLogEnum.RequestApproved,
      RequestActionLogEnum.RequestApprovedAndPendingForInvoicePayment,
      RequestActionLogEnum.RequestBasicApprovedViaEmployeeOrLicenseManager,
      RequestActionLogEnum.RequestReturnedForModification,
      RequestActionLogEnum.RequestReturnedAfterModification,
      RequestActionLogEnum.RequestResubmitted,
    ];
    return notesActionIds.includes(currentLog.actionType?.id ?? -1);
  }

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.langService.getLocalizedValueDynamic(item, baseProperty);
  }
}
