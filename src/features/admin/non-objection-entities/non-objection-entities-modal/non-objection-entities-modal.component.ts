import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { LanguageService } from '@/services/shared/language.service';
import { Component, Inject, inject } from '@angular/core';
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
import { TextareaModule } from 'primeng/textarea';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { NonObjection } from '@/models/features/setting/NonObjection/NonObjection';
import { Observable } from 'rxjs';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { AlertService } from '@/services/shared/alert.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { EnumValue } from '@/models/features/setting/enumValue';
import { TranslatePipe } from '@ngx-translate/core';
import { ValidationMessagesComponent } from '../../../../shared/validation-message/validation-message.component';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-non-objection-entities-modal',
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
    TextareaModule,
    ReactiveFormsModule,
    TranslatePipe,
    ValidationMessagesComponent,
  ],
  templateUrl: './non-objection-entities-modal.component.html',
  styleUrl: './non-objection-entities-modal.component.scss',
})
export class NonObjectionEntitiesModalComponent extends BasePopupComponent<NonObjection> {
  //#region  variables
  declare direction: LAYOUT_DIRECTION_ENUM;
  override form!: FormGroup<any>;
  declare viewMode: ViewModeEnum;
  enumvalues: EnumValue[] = [];
  enumValueOptions: any[] = [];
  override model!: NonObjection;
  first: number = 0;
  rows: number = 10;
  isCreateMode = false;
  fkLookupTypeId: any;
  //#endregion

  //#region injects
  activatedRoute = inject(ActivatedRoute);
  alertService = inject(AlertService);
  fb = inject(FormBuilder);
  langServic = inject(LanguageService);
  //#endregion
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    super();
  }
  override beforeSave(model: NonObjection, form: FormGroup): Observable<boolean> | boolean {
    return form.valid;
  }
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }

  override afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }

  override initPopup() {
    this.model = this.data.model;
    this.enumvalues = this.data?.lookups?.enumvalue;
    this.enumValueOptions = this.enumvalues.map((x) => ({
      label: this.getCurrentLanguage() === 'en' ? x.nameEn : x.nameAr,
      value: x.id,
    }));

    this.viewMode = this.data.viewMode;
    this.isCreateMode = this.viewMode == ViewModeEnum.CREATE;
  }
  override prepareModel(
    model: NonObjection,
    form: FormGroup
  ): NonObjection | Observable<NonObjection> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }

  SubmitSave() {
    this.save$.next();
  }
  override buildForm() {
    this.form = this.fb.group(this.model.buildForm());
  }
  override saveFail(error: Error): void {}

  //#region ControlName
  get EmailControl() {
    return this.form.get('email') as FormControl;
  }

  get NameEnControl() {
    return this.form.get('nameEn') as FormControl;
  }

  get NameArControl() {
    return this.form.get('nameAr') as FormControl;
  }

  get fkCategoryEntityIdControl() {
    return this.form.get('fkCategoryEntityId') as FormControl;
  }

  //#endregion
}
