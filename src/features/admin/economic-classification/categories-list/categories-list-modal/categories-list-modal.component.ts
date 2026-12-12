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
import { Category } from '@/models/features/Economic/categories/categorie';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { AlertService } from '@/services/shared/alert.service';
import { ActivatedRoute } from '@angular/router';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-categories-list-modal',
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
  ],
  templateUrl: './categories-list-modal.component.html',
  styleUrl: './categories-list-modal.component.scss',
})
export class CategoriesListModalComponent extends BasePopupComponent<Category> {
  //#region variables
  override model!: Category;
  override form!: FormGroup<any>;
  declare viewMode: ViewModeEnum;
  declare direction: LAYOUT_DIRECTION_ENUM;
  isCreateMode = false;
  GroupId: number = 0;
  declare groupName: string;

  //#endregion

  //#region injects
  alertService = inject(AlertService);
  route = inject(ActivatedRoute);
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
  //#endregion

  override close() {
    this.dialogRef.close();
  }
  override beforeSave(model: Category, form: FormGroup): Observable<boolean> | boolean {
    return form.valid;
  }

  override afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }
  override initPopup() {
    this.model = this.data.model;
    this.groupName = this.data.groupName;
    this.GroupId = this.model.fKClassificationGroupId;
    this.viewMode = this.data.viewMode;
    this.isCreateMode = this.viewMode == ViewModeEnum.CREATE;
  }

  override buildForm() {
    this.form = this.fb.group(this.model.buildForm(this.GroupId));
  }
  override saveFail(error: Error): void {}

  override prepareModel(model: Category, form: FormGroup): Category | Observable<Category> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }

  //#region ControlName
  get NameArControl() {
    return this.form.get('nameAr') as FormControl;
  }

  get NameControl() {
    return this.form.get('nameEn') as FormControl;
  }
  //#endregion
}
