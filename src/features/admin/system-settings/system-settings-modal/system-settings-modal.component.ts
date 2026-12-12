import { Component, inject, OnInit } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { SystemSettingService } from '@/services/setting/system-setting.service';
import { AlertService } from '@/services/shared/alert.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { SYSTEM_SETTING_OPTIONS, SystemSettingOption } from '@/enums/system-setting-option';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-system-settings-modal',
  imports: [InputTextModule, Select, FormsModule, TranslatePipe, ReactiveFormsModule],
  templateUrl: './system-settings-modal.component.html',
  styleUrl: './system-settings-modal.component.scss',
})
export class SystemSettingsModalComponent
  extends BasePopupComponent<SystemSetting>
  implements OnInit
{
  declare model: SystemSetting;
  declare form: FormGroup;
  alertService = inject(AlertService);
  service = inject(SystemSettingService);
  fb = inject(FormBuilder);
  isCreateMode = false;
  declare viewMode: ViewModeEnum;
  data = inject(MAT_DIALOG_DATA);
  systemSettingOptions: SystemSettingOption[] = SYSTEM_SETTING_OPTIONS;

  override saveFail(error: Error): void {
    // logic after error if there
  }

  override prepareModel(
    model: SystemSetting,
    form: FormGroup
  ): SystemSetting | Observable<SystemSetting> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }

  override initPopup() {
    this.model = this.data.model;
    this.viewMode = this.data.viewMode;
    this.isCreateMode = this.viewMode == ViewModeEnum.CREATE;
  }

  override buildForm() {
    this.form = this.fb.group(this.model.buildForm());
  }

  beforeSave(model: SystemSetting, form: FormGroup) {
    // manipulation before save
    return form.valid;
  }

  afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }

  get langOptionLabel(): string {
    const lang = this.languageService.getCurrentLanguage();
    return lang === LANGUAGE_ENUM.ARABIC ? 'nameAr' : 'nameEn';
  }
}
