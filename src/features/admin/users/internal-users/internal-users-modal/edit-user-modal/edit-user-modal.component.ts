import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { LanguageService } from '@/services/shared/language.service';
import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { MultiSelectModule } from 'primeng/multiselect';
import { TableModule } from 'primeng/table';
import { PasswordModule } from 'primeng/password';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';
import { TranslatePipe } from '@ngx-translate/core';
import { ValidationMessagesComponent } from '../../../../../../shared/validation-message/validation-message.component';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { Role } from '@/models/auth/Role/Role';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { M } from '@angular/material/dialog.d-B5HZULyo';
import { Observable } from 'rxjs';
import { AlertService } from '@/services/shared/alert.service';
@Component({
  selector: 'app-edit-user-modal',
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
    ValidationMessagesComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './edit-user-modal.component.html',
  styleUrl: './edit-user-modal.component.scss',
})
export class EditUserModalComponent
  extends BasePopupComponent<InternalUserProfile>
  implements OnInit {
  //#region variables
  model: InternalUserProfile = new InternalUserProfile();
  declare direction: LAYOUT_DIRECTION_ENUM;
  form!: FormGroup<any>;
  declare jobs: Lookup[];
  declare departments: Lookup[];
  declare roles: Role[];

  selected!: string;
  selectedMediaCoverage: string[] = [];
  value1: number = 50;
  attendance: any[] = [];
  //#endregion

  //#region injects
  fb = inject(FormBuilder);
  alertService = inject(AlertService);

  //#endregion
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    super();
  }
  // ngOnInit(): void {
  //   this.initPopup();
  // }
  //#region ovverrides

  override initPopup() {
    this.model = this.data.model;
    this.model.rolesToUser = (this.model.rolesToUser ?? []).map((r: any) =>
      typeof r === 'string' ? r : (r?.id ?? r?.Id)
    );
    this.model.confirmEmail = this.model.email;
    this.jobs = this.data.lookups.jobs || [];
    this.roles = this.data.lookups.roles || [];
    this.departments = this.data.lookups.departments || [];
    this.buidForm();
  }

  override prepareModel(
    model: InternalUserProfile,
    form: FormGroup
  ): InternalUserProfile | Observable<InternalUserProfile> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }
  override buildForm(): void {
    // nationalId / email / phoneNumber are read-only here, so the form must not
    // validate them - otherwise a user whose stored values fail the model
    // validators can never be saved, with no visible error to explain it.
    const { fullNameAr, fullNameEn, fkDepartmentId, fkJobId, rolesToUser, isActive } =
      this.model.buildForm();
    this.form = this.fb.group({
      fullNameAr,
      fullNameEn,
      fkDepartmentId,
      fkJobId,
      rolesToUser,
      isActive,
    });
  }
  override saveFail(error: Error): void {
    this.alertService.showErrorMessage({ messages: ['COMMON.ERROR'] });
  }
  override afterSave(model: InternalUserProfile, dialogRef: M<any, any>): void {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }
  override beforeSave(model: InternalUserProfile, form: FormGroup): Observable<boolean> | boolean {
    return form.valid;
  }
  //#endregion
  buidForm() {
    this.buildForm();
  }

  //#region helpers
  isArabic() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC;
  }
  //#endregion

  //#region controls
  get fullNameArControl() {
    return this.form.get('fullNameAr') as FormControl;
  }
  get fullNameEnControl() {
    return this.form.get('fullNameEn') as FormControl;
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

  //#region roles
  roleLabel() {
    return this.isArabic() ? 'roleNameAr' : 'roleName';
  }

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
  get selectedRoles(): Role[] {
    const ids = ((this.model.rolesToUser ?? []) as string[]).map((id) => id?.toLowerCase());
    return this.roles.filter((r) => ids.includes(r.id.toString().toLowerCase()));
  }

  //#endregion
}
