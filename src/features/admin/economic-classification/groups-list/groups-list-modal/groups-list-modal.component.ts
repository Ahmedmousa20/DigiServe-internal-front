import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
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
import { Group } from '@/models/features/Economic/Group';
import { Observable } from 'rxjs';
import { AlertService } from '@/services/shared/alert.service';
import { LanguageService } from '@/services/shared/language.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';
import { GeniricAstricComponent } from '../../../../../shared/geniric-astric/geniric-astric.component';
import { GenericCheckboxComponent } from '../../../../../shared/geniric-checkbox/geniric-checkbox.component';
import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { LANGUAGE_ENUM } from '@/enums/language-enum';

@Component({
  selector: 'app-groups-list-modal',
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
    GenericCheckboxComponent,
  ],
  templateUrl: './groups-list-modal.component.html',
  styleUrl: './groups-list-modal.component.scss',
})
export class GroupsListModalComponent extends BasePopupComponent<Group> {
  //#region variables
  override model!: Group;
  override form!: FormGroup<any>;
  declare viewMode: ViewModeEnum;
  declare direction: LAYOUT_DIRECTION_ENUM;
  isCreateMode = false;
  SectionId: number = 0;
  //#endregion

  //#region injects
  alertService = inject(AlertService);
  route = inject(ActivatedRoute);
  fb = inject(FormBuilder);
  langServic = inject(LanguageService);
  declare sectionName: string;
  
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
  override beforeSave(model: Group, form: FormGroup): Observable<boolean> | boolean {
    return form.valid;
  }

  override afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }
  override initPopup() {
    this.model = this.data.model;
    this.sectionName = this.data.sectionName;
    this.SectionId = this.model.sectionId;
    this.viewMode = this.data.viewMode;
    this.isCreateMode = this.viewMode == ViewModeEnum.CREATE;
  }

  override buildForm() {
    this.form = this.fb.group(this.model.buildForm(this.SectionId));
  }
  override saveFail(error: Error): void {}

  override prepareModel(model: Group, form: FormGroup): Group | Observable<Group> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }

  //#region ControlName
  get NameArControl() {
    return this.form.get('nameAr') as FormControl;
  }

  get NameControl() {
    return this.form.get('name') as FormControl;
  }
  //#endregion
}
