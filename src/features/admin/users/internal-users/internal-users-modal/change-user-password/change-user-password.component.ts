import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { LanguageService } from '@/services/shared/language.service';
import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { MultiSelectModule } from 'primeng/multiselect';
import { TableModule } from 'primeng/table';
import { PasswordModule } from 'primeng/password';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { userProfile } from '@/models/features/Login/Profile';
import { TranslatePipe } from '@ngx-translate/core';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ChangePassword } from '@/models/auth/changePassword';
import { AuthService } from '@/services/auth/auth.service';
import { ValidationMessagesComponent } from '../../../../../../shared/validation-message/validation-message.component';
import { AlertService } from '@/services/shared/alert.service';
import { DIALOG_ENUM } from '@/enums/dialog-enum';

@Component({
  selector: 'app-change-user-password',
  imports: [
    CommonModule,
    FormsModule,
    SelectModule,
    InputTextModule,
    InputNumberModule,
    DatePickerModule,
    MultiSelectModule,
    TableModule,
    PasswordModule,
    TranslatePipe,
    ReactiveFormsModule,
    ValidationMessagesComponent,
  ],
  templateUrl: './change-user-password.component.html',
  styleUrl: './change-user-password.component.scss',
})
export class ChangeUserPasswordComponent implements OnInit {
  //#region variables
  declare direction: LAYOUT_DIRECTION_ENUM;
  model: ChangePassword = new ChangePassword();
  profile: userProfile = new userProfile();
  declare form: FormGroup<any>;

  //#endregion

  //#region injects
  languageService = inject(LanguageService);
  dialogRef = inject(DialogRef);
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  alertService = inject(AlertService);

  //#endregion
  cities = [
    { name: 'New York', code: 'NY' },
    { name: 'Rome', code: 'RM' },
    { name: 'London', code: 'LDN' },
    { name: 'Istanbul', code: 'IST' },
    { name: 'Paris', code: 'PRS' },
  ];

  mediaCoverageOptions = [
    { name: 'تغطية محلية', value: 'local' },
    { name: 'تغطية إقليمية', value: 'regional' },
    { name: 'تغطية دولية', value: 'international' },
    { name: 'تغطية على مواقع التواصل الاجتماعي', value: 'social' },
  ];

  selected!: string;
  selectedMediaCoverage: string[] = [];
  value1: number = 50;
  attendance: any[] = [];

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
  ngOnInit(): void {
    this.buildForm();
    this.profile = this.data.model;
  }

  //#region controls
  get newPasswordControl() {
    return this.form.get('newPassword') as FormControl;
  }

  get confirmPasswordControl() {
    return this.form.get('confirmPassword') as FormControl;
  }
  //#endregion
  close() {
    this.dialogRef.close(DIALOG_ENUM.OK);
  }

  buildForm() {
    this.form = this.fb.group(this.model.buildForm(), {
      validators: this.passwordsMatchValidator(),
    });
  }

  prepareModel() {
    this.model = Object.assign(this.model, { ...this.form.value });
    this.model.email = this.profile.email;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.prepareModel();
    this.authService.resetOtherPassword(this.model).subscribe({
      next: (res) => {
        this.close();
        const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
        this.alertService.showSuccessMessage(successObject);
      },
      error: (err: any) => {},
    });
  }

  //#region helpers
  isArabic() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC;
  }

  private passwordsMatchValidator(): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const newPwd = group.get('newPassword')?.value;
      const confirm = group.get('confirmPassword')?.value;
      return newPwd === confirm ? null : { passwordMismatch: true };
    };
  }
  //#endregion
}
