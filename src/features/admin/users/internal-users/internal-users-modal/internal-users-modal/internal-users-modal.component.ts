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
} from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { MultiSelectModule } from 'primeng/multiselect';
import { TableModule } from 'primeng/table';
import { PasswordModule } from 'primeng/password';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { userProfile } from '@/models/features/Login/Profile';
import { M } from '@angular/material/dialog.d-B5HZULyo';
import { Observable } from 'rxjs';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AlertService } from '@/services/shared/alert.service';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { ValidationMessagesComponent } from '../../../../../../shared/validation-message/validation-message.component';
import { Role } from '@/models/auth/Role/Role';
import { TranslatePipe } from '@ngx-translate/core';
import { ProfileService } from '@/services/Login/Profile.service';
import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
@Component({
  selector: 'app-internal-users-modal',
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
    ValidationMessagesComponent,
    ReactiveFormsModule,
    TranslatePipe,
  ],
  templateUrl: './internal-users-modal.component.html',
  styleUrl: './internal-users-modal.component.scss',
})
export class InternalUsersModalComponent
  extends BasePopupComponent<InternalUserProfile>
  implements OnInit
{
  //#region variables
  override model!: InternalUserProfile;
  declare jobs: Lookup[];
  declare departments: Lookup[];
  declare roles: Role[];
  override form!: FormGroup<any>;
  declare direction: LAYOUT_DIRECTION_ENUM;
  isCreateMode = false;
  declare viewMode: ViewModeEnum;
  userService = inject(ProfileService);
  //#endregion

  //#region injects
  fb = inject(FormBuilder);
  alertService = inject(AlertService);
  //#endregion

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    super();
  }

  //#region controls
  get fullNameArControl() {
    return this.form.get('fullNameAr') as FormControl;
  }
  get fullNameEnControl() {
    return this.form.get('fullNameEn') as FormControl;
  }
  get nationalIdControl() {
    return this.form.get('nationalId') as FormControl;
  }
  get isActiveControl() {
    return this.form.get('isActive') as FormControl;
  }
  get emailControl() {
    return this.form.get('email') as FormControl;
  }

  get confirmEmailControl() {
    return this.form.get('confirmEmail') as FormControl;
  }

  get phoneNumberControl() {
    return this.form.get('phoneNumber') as FormControl;
  }
  get fkDepartmentIdControl() {
    return this.form.get('fkDepartmentId') as FormControl;
  }
  get fkJobIdControl() {
    return this.form.get('fkJobId') as FormControl;
  }

  get rolesToUserControl() {
    return this.form.get('rolesToUser') as FormControl;
  }
  //#endregion

  //#region overrides
  override initPopup(): void {
    this.model = this.data.model;
    this.jobs = this.data.lookups.jobs || [];
    this.roles = this.data.lookups.roles || [];
    this.departments = this.data.lookups.departments || [];
    this.viewMode = this.data.viewMode;
    this.isCreateMode = this.viewMode == ViewModeEnum.CREATE;
  }
  override buildForm(): void {
    this.form = this.fb.group(this.model.buildForm(), {
      validators: this.matchEmailValidator.bind(this),
    });
  }
  override saveFail(error: Error): void {}
  override afterSave(model: InternalUserProfile, dialogRef: M<any, any>): void {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }
  override beforeSave(model: InternalUserProfile, form: FormGroup): Observable<boolean> | boolean {
    return form.valid;
  }
  override prepareModel(
    model: InternalUserProfile,
    form: FormGroup
  ): InternalUserProfile | Observable<InternalUserProfile> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }

  //#endregion

  //#region helpers
  private matchEmailValidator(group: AbstractControl): ValidationErrors | null {
    const pass = group.get('email')?.value;
    const confirm = group.get('confirmEmail')?.value;
    return pass && confirm && pass === confirm ? null : { emailMismatch: true };
  }
  get selectedRoles(): Role[] {
    const ids = (this.model.rolesToUser ?? []) as string[];
    return this.roles.filter((r) => ids.includes(r.id.toString()));
  }

  isArabic() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC;
  }

  roleLabel() {
    return this.isArabic() ? 'roleNameAr' : 'roleName';
  }
  //#endregion

  onRolesModelChange(value: string[] | null) {
    this.model.rolesToUser = value ?? [];
  }

  removeRole(roleOrId: Role | string) {
    const idToRemove =
      typeof roleOrId === 'string' ? roleOrId : ((roleOrId as any)?.id ?? (roleOrId as any)?.Id);

    if (!idToRemove) return;

    const current = (this.model.rolesToUser ?? []) as any[];

    this.model.rolesToUser = current.filter((item) => {
      const itemId = typeof item === 'string' ? item : (item?.id ?? item?.Id);
      return itemId !== idToRemove;
    });
  }
}
