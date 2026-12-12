import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { LanguageService } from '@/services/shared/language.service';
import { DialogRef } from '@angular/cdk/dialog';
import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DatePickerModule } from 'primeng/datepicker';
import { MultiSelectModule } from 'primeng/multiselect';
import { TableModule } from 'primeng/table';
import { PasswordModule } from 'primeng/password';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { RoleService } from '@/services/auth/Role.sevice';
import { Role } from '@/models/auth/Role/Role';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { userProfile } from '@/models/features/Login/Profile';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { InternalUserService } from '@/services/auth/internal-user.service';
import { AlertService } from '@/services/shared/alert.service';
import { InternalUserProfile } from '@/models/auth/internal-user/internal-user';

@Component({
  selector: 'app-edit-user-role-modal',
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
  ],
  templateUrl: './edit-user-role-modal.component.html',
  styleUrl: './edit-user-role-modal.component.scss',
})
export class EditUserRoleModalComponent {
  declare direction: LAYOUT_DIRECTION_ENUM;
  roles: Role[] = [];
  rolesToUser: any;

  profile: InternalUserProfile = new InternalUserProfile();
  languageService = inject(LanguageService);
  dialogRef = inject(MatDialogRef);
  roleService = inject(RoleService);
  internalUserService = inject(InternalUserService);
  alertService = inject(AlertService);

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {}
  ngOnInit() {
    this.initPopup();
  }
  close(value?: DIALOG_ENUM) {
    this.dialogRef.close(value);
  }

  initPopup() {
    this.profile = this.data.model;
    this.roles = this.data.lookups.roles || [];
    this.profile.rolesToUser = (this.profile.rolesToUser ?? []).map((r: any) =>
      typeof r === 'string' ? r : (r?.id ?? r?.Id)
    ); // string[]
  }

  submit() {
    // Same PUT api/internal-user as the edit dialog. Everything but rolesToUser is sent
    // back unchanged, so this edits the roles only.
    this.internalUserService.update(this.profile).subscribe({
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

  //#region helpers
  isArabic() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC;
  }

  roleLabel() {
    return this.isArabic() ? 'roleNameAr' : 'roleName';
  }

  get selectedRoles(): Role[] {
    const ids = ((this.profile.rolesToUser ?? []) as string[]).map((id) => id?.toLowerCase());
    return this.roles.filter((r) => ids.includes(r.id.toString().toLowerCase()));
  }

  //#endregion

  onRolesModelChange(value: string[] | null) {
    this.profile.rolesToUser = value ?? [];
  }

  removeRole(roleOrId: Role | string) {
    const idToRemove =
      typeof roleOrId === 'string' ? roleOrId : ((roleOrId as any)?.id ?? (roleOrId as any)?.Id);

    if (!idToRemove) return;

    const current = (this.profile.rolesToUser ?? []) as any[];

    this.profile.rolesToUser = current.filter((item) => {
      const itemId = typeof item === 'string' ? item : (item?.id ?? item?.Id);
      return itemId !== idToRemove;
    });
  }
}
