import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ExternalAccountData } from '@/models/features/accounts/external-account-data/external-account-data';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { AlertService } from '@/services/shared/alert.service';
import { Component, Inject, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { Observable } from 'rxjs';
import { FileUploadComponent } from '../../../../../shared/file-upload';
import { ValidationMessagesComponent } from '../../../../../shared/validation-message/validation-message.component';

@Component({
  selector: 'app-update-account-data-modal',
  standalone: true,
  imports: [
    TranslateModule,
    ReactiveFormsModule,
    InputTextModule,
    SelectModule,
    FileUploadComponent,
    ValidationMessagesComponent,
  ],
  templateUrl: './update-account-data-modal.component.html',
  styleUrl: './update-account-data-modal.component.scss',
})
export class UpdateAccountDataModalComponent extends BasePopupComponent<ExternalAccountData> {
  private readonly fb = inject(FormBuilder);
  private readonly alertService = inject(AlertService);

  model: ExternalAccountData = new ExternalAccountData();
  form!: FormGroup;
  nationalities: Lookup[] = [];

  // Matches the attachment hint shown to the user: 2 MB, .jpg / .png / .pdf
  readonly maxAttachmentSize = 2097152;
  readonly attachmentTypes = ['.jpg', '.png', '.pdf'];

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    super();
  }

  override initPopup(): void {
    this.model = this.data.model;
    this.nationalities = this.data.lookups?.nationalities ?? [];
  }

  override buildForm(): void {
    const { userName, nationalId, phoneNumber, email, fullNameAr, fullNameEn, nationalityId } =
      this.model;

    this.form = this.fb.group({
      userName: [userName, [Validators.required, Validators.maxLength(256)]],
      nationalId: [nationalId, [Validators.required, Validators.maxLength(250)]],
      phoneNumber: [phoneNumber, [Validators.required, Validators.maxLength(250)]],
      email: [email, [Validators.required, Validators.email, Validators.maxLength(250)]],
      fullNameAr: [fullNameAr, [Validators.required, Validators.maxLength(600)]],
      fullNameEn: [fullNameEn, [Validators.maxLength(600)]],
      nationalityId: [nationalityId, [Validators.required]],
      // app-file-upload writes the uploaded attachment ids here; an empty array is invalid.
      attachments: [[] as string[], [Validators.required]],
    });
  }

  override beforeSave(_model: ExternalAccountData, form: FormGroup): Observable<boolean> | boolean {
    return form.valid;
  }

  override prepareModel(model: ExternalAccountData, form: FormGroup): ExternalAccountData {
    const { attachments, ...values } = form.value;
    this.model = Object.assign(model, values, { attachmentDocId: attachments?.[0] });
    return this.model;
  }

  // The backend answers with an error key; show its translation when there is one.
  override saveFail(error: any): void {
    const messageKey = error?.error?.error?.messageKey;
    const key = messageKey ? `COMMON.${messageKey}` : null;
    const hasTranslation = !!key && this.translate.instant(key) !== key;
    this.alertService.showErrorMessage({ messages: [hasTranslation ? key! : 'COMMON.ERROR'] });
  }

  override afterSave(): void {
    this.alertService.showSuccessMessage({ messages: ['COMMON.SAVED_SUCCESSFULLY'] });
  }

  isArabic(): boolean {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC;
  }

  control(name: string): FormControl {
    return this.form.get(name) as FormControl;
  }
}
