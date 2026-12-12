import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { userProfile } from '@/models/features/Login/Profile';
import { LinkedAccountUserProfile } from '@/models/features/orders/linked-account/linked-account-user-profile/linked-account-user-profile';
import { LanguageService } from '@/services/shared/language.service';
import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-linked-account-management-modal',
  imports: [TranslatePipe, DatePipe],
  templateUrl: './linked-account-management-modal.component.html',
  styleUrl: './linked-account-management-modal.component.scss'
})
export class LinkedAccountUserProfileModalComponent implements OnInit {
  declare model: LinkedAccountUserProfile;
  declare form: FormGroup;
  dialogRef = inject(MatDialogRef);
  declare direction: LAYOUT_DIRECTION_ENUM;

  data = inject(MAT_DIALOG_DATA);
  languageService = inject(LanguageService);
  isArabicLang = this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;
  datePipe: any;

   ngOnInit() {
    const currentLang = this.languageService.getCurrentLanguage();
    this.direction = currentLang === LANGUAGE_ENUM.ENGLISH
      ? LAYOUT_DIRECTION_ENUM.LTR
      : LAYOUT_DIRECTION_ENUM.RTL;

    this.model = this.data?.model ?? new LinkedAccountUserProfile();
    console.log('LinkedAccountUserProfileModalComponent initialized with model:', this.model);  
  }

  close(): void {
    this.dialogRef.close();
  }

  // Generic helper to pick Arabic/English value
  getLocalizedValue(model: any, enKey: keyof typeof model, arKey: keyof typeof model): string {
    return this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? ((model[enKey] as string) ?? '-')
      : ((model[arKey] as string) ?? '-');
  }

  // Format date
  formatDate(date: string | Date): string {
    if (!date) return '-';
    return this.datePipe.transform(date, 'dd/MM/yyyy')!;
  }

  // Specific getters for the modal fields
  getFullName(): string {
    return this.getLocalizedValue(this.model, 'fullNameEn', 'fullNameAr');
  }

  getNationality(): string {
    return this.getLocalizedValue(this.model, 'nationalityNameEn', 'nationalityNameAr');
  }

  getGender(): string {
    return this.getLocalizedValue(this.model, 'genderNameEn', 'genderNameAr');
  }

  getRegion(): string {
    return this.getLocalizedValue(this.model, 'regionNameEn', 'regionNameAr');
  }

  getCity(): string {
    return this.getLocalizedValue(this.model, 'cityNameEn', 'cityNameAr');
  }

  getEducationLevel(): string {
    return this.getLocalizedValue(this.model, 'educationLevelEn', 'educationLevelAr');
  }
}
