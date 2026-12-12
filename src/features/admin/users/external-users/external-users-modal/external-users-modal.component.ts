import { Component, inject, OnInit } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { AlertService } from '@/services/shared/alert.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { M } from '@angular/material/dialog.d-B5HZULyo';
import { Observable } from 'rxjs';
import { userProfile } from '@/models/features/Login/Profile';
import { LanguageService } from '@/services/shared/language.service';
import { TranslatePipe } from '@ngx-translate/core';
import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { CommonModule } from '@angular/common';
import ExternalUser from '@/models/features/Login/external-user';

@Component({
  selector: 'app-external-users-modal',
  imports: [TranslatePipe, CommonModule],
  templateUrl: './external-users-modal.component.html',
  styleUrl: './external-users-modal.component.scss',
})
export class ExternalUsersModalComponent implements OnInit {
  declare model: ExternalUser;
  declare form: FormGroup;
  dialogRef = inject(MatDialogRef);
  declare direction: LAYOUT_DIRECTION_ENUM;

  data = inject(MAT_DIALOG_DATA);
  languageService = inject(LanguageService);
  isArabicLang = this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;
  ngOnInit() {
    this.direction =
      this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
        ? LAYOUT_DIRECTION_ENUM.LTR
        : LAYOUT_DIRECTION_ENUM.RTL;
    this.model = this.data.model ?? new ExternalUser();
  }
  close(): void {
    this.dialogRef.close();
  }
}
