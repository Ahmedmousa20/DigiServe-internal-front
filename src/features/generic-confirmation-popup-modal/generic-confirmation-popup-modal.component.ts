import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { LanguageService } from '@/services/shared/language.service';
import { DialogRef } from '@angular/cdk/dialog';
import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-generic-confirmation-popup-modal',
  imports: [CommonModule, TranslateModule],
  templateUrl: './generic-confirmation-popup-modal.component.html',
  styleUrl: './generic-confirmation-popup-modal.component.scss'
})
export class GenericConfirmationPopupModalComponent {
  declare direction: LAYOUT_DIRECTION_ENUM;
  languageService = inject(LanguageService);
  // dialogRef = inject(MatDialogRef);
  dialogRef = inject(MatDialogRef<GenericConfirmationPopupModalComponent>);
  data = inject<{ saveDraft: boolean }>(MAT_DIALOG_DATA);
  close() {
    this.dialogRef.close();
  }
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  dialog = inject(MatDialog);
  matDialog = inject(MatDialog);
  router = inject(Router);

  confirm(): void {
    this.dialogRef.close(true);
  }

}
