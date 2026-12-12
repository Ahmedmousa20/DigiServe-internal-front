import { Component, Inject, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import { PaginatorModule } from 'primeng/paginator';
import { DatePickerModule } from 'primeng/datepicker';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { Observable } from 'rxjs';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AlertService } from '@/services/shared/alert.service';
import { TranslatePipe } from '@ngx-translate/core';
import { ValidationMessagesComponent } from '../../../../../shared/validation-message/validation-message.component';
import { SubLookup } from '@/models/features/lookups/SubLookup/Sublookup';

@Component({
  selector: 'app-lookup-modal',
  imports: [
    FormsModule,
    InputTextModule,
    ReactiveFormsModule,
    CommonModule,
    TabsModule,
    TableModule,
    PaginatorModule,
    DatePickerModule,
    FormsModule,
    TranslatePipe,
    ValidationMessagesComponent,
  ],
  templateUrl: './Sublookup-modal.component.html',
  styleUrl: './Sublookup-modal.component.scss',
})
export class SubLookupModalComponent extends BasePopupComponent<SubLookup> implements OnInit {
  //#region  variables
  declare direction: LAYOUT_DIRECTION_ENUM;
  override form!: FormGroup<any>;
  declare viewMode: ViewModeEnum;
  override model!: SubLookup;
  first: number = 0;
  rows: number = 10;
  isCreateMode = false;
  fkLookupTypeId: any;
  //#endregion

  //#region injects
  alertService = inject(AlertService);
  fb = inject(FormBuilder);
  langServic = inject(LanguageService);
  //#endregion

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    super();
  }
  //#region Custome Functions
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }

  getLookupName() {
    return this.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? (sessionStorage.getItem('typeEn') ?? '')
      : (sessionStorage.getItem('typeAr') ?? '');
  }
  //#endregion

  override close() {
    this.dialogRef.close();
  }

  override beforeSave(model: SubLookup, form: FormGroup): Observable<boolean> | boolean {
    return form.valid;
  }

  override afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }
  override initPopup() {
    this.model = this.data.model;
    this.viewMode = this.data.viewMode;
    this.isCreateMode = this.viewMode == ViewModeEnum.CREATE;
  }
  override prepareModel(model: SubLookup, form: FormGroup): SubLookup | Observable<SubLookup> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }

  override buildForm() {
    this.form = this.fb.group(this.model.buildForm());
  }
  override saveFail(error: Error): void {}

  //#region ControlName
  get SubLookupArControl() {
    return this.form.get('subLookupAr') as FormControl;
  }

  get SubLookupEnControl() {
    return this.form.get('subLookupEn') as FormControl;
  }
  //#endregion
}
