import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { EconomicSectionService } from '@/services/features/economic-classification/economic-section.service';
import { AlertService } from '@/services/shared/alert.service';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { ValidationMessagesComponent } from '../../../../../shared/validation-message/validation-message.component';
import { TranslatePipe } from '@ngx-translate/core';
import { RequiredMarkerDirective } from '../../../../../shared/directives/required-marker.directive';

@Component({
  selector: 'app-classification-section-modal',
  imports: [
    InputTextModule,
    TableModule,
    ValidationMessagesComponent,
    TranslatePipe,
    ReactiveFormsModule,
    RequiredMarkerDirective,
  ],
  templateUrl: './classification-section-modal.component.html',
  styleUrl: './classification-section-modal.component.scss',
})
export class ClassificationSectionModalComponent
  extends BasePopupComponent<EconomicSection>
  implements OnInit
{
  declare model: EconomicSection;
  declare form: FormGroup;
  alertService = inject(AlertService);
  service = inject(EconomicSectionService);
  fb = inject(FormBuilder);
  isCreateMode = false;
  declare viewMode: ViewModeEnum;
  data = inject(MAT_DIALOG_DATA);

  get nameArControl() {
    return this.form.get('nameAr') as FormControl;
  }

  get nameEnControl() {
    return this.form.get('nameEn') as FormControl;
  }

  override saveFail(error: Error): void {
    // logic after error if there
  }

  override prepareModel(
    model: EconomicSection,
    form: FormGroup
  ): EconomicSection | Observable<EconomicSection> {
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

  beforeSave(model: EconomicSection, form: FormGroup) {
    // manipulation before save
    return form.valid;
  }

  afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }

  getPropertyName() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH ? 'nameEn' : 'nameAr';
  }
}
