import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { InternalUserService } from '@/services/auth/internal-user.service';
import { AlertService } from '@/services/shared/alert.service';
import { LanguageService } from '@/services/shared/language.service';
import { DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-user-activation-modal',
  imports: [CommonModule, TranslatePipe],
  templateUrl: './user-activation-modal.component.html',
  styleUrl: './user-activation-modal.component.scss',
})
export class UserActivationModalComponent implements OnInit {
  //#region variables
  profile: InternalUserProfile = new InternalUserProfile();
  //#endregion

  //#region injects
  languageService = inject(LanguageService);
  dialogRef = inject(MatDialogRef);
  internalUserService = inject(InternalUserService);
  alertService = inject(AlertService);
  //#endregion

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}

  ngOnInit(): void {
    this.profile = this.data.model;
  }

  close(value?: DIALOG_ENUM) {
    this.dialogRef.close(value);
  }

  submit() {
    // Same PUT api/internal-user as the edit dialog. Only isActive is flipped; rolesToUser
    // is left undefined, which the handler reads as "leave the user's roles alone".
    // The payload is a clone so the dialog keeps showing the current state if the call fails.
    const payload = this.profile.clone<InternalUserProfile>({
      isActive: !this.profile.isActive,
      rolesToUser: undefined,
    });

    this.internalUserService.update(payload).subscribe({
      next: () => {
        this.close(DIALOG_ENUM.OK);
        const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
        this.alertService.showSuccessMessage(successObject);
      },
      error: () => {
        this.alertService.showErrorMessage({ messages: ['COMMON.ERROR'] });
      },
    });
  }
}
