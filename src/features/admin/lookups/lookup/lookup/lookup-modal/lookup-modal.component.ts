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
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { LookupService } from '@/services/lookups/Lookup/lookup.service';
import { LookupFilter } from '@/models/features/lookups/Lookup/lookup.filter';
import { PaginationParams } from '@/models/shared/pagination-params';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { Observable, of, switchMap } from 'rxjs';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { AlertService } from '@/services/shared/alert.service';
import { TranslatePipe } from '@ngx-translate/core';
import { ValidationMessagesComponent } from '../../../../../../shared/validation-message/validation-message.component';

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
  templateUrl: './lookup-modal.component.html',
  styleUrl: './lookup-modal.component.scss',
})
export class LookupModalComponent extends BasePopupComponent<Lookup> implements OnInit {
  //#region  variables
  declare direction: LAYOUT_DIRECTION_ENUM;
  override form!: FormGroup<any>;
  declare viewMode: ViewModeEnum;
  override model!: Lookup;
  first: number = 0;
  rows: number = 10;
  isCreateMode = false;
  fkLookupTypeId: any;
  //#endregion

  //#region injects
  alertService = inject(AlertService);
  fb = inject(FormBuilder);
  langServic = inject(LanguageService);
  lookupService = inject(LookupService);
  //#endregion

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    super();
  }
  //#region Custome Functions
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }

  getSubLookupName() {
    return this.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? (sessionStorage.getItem('typeEn') ?? '')
      : (sessionStorage.getItem('typeAr') ?? '');
  }
  //#endregion

  override close() {
    this.dialogRef.close();
  }

  override beforeSave(model: Lookup, form: FormGroup): Observable<boolean> | boolean {
    if (!form.valid) {
      return false;
    }

    // Get values from form (not from model - model might not be updated yet)
    const formAr = form.get('lookupAr')?.value?.trim().toLowerCase() || '';
    const formEn = form.get('lookupEn')?.value?.trim().toLowerCase() || '';

    // Validate that both names are provided
    if (!formAr || !formEn) {
      return false;
    }

    // prevent duplicates within the same lookup type
    const filter = new LookupFilter();
    filter.fkLookupTypeId = model.fkLookupTypeId;

    const params = new PaginationParams();
    params.pageNumber = 1;
    params.pageSize = 10000;

    return this.lookupService.loadPaginated(params, filter as any).pipe(
      switchMap((res) => {
        // Check if Arabic name OR English name already exists
        const isDuplicate = res.list.some((l) => {
          const isDifferentRecord = !model.id || l.id !== model.id;
          const existingAr = l.lookupAr?.trim().toLowerCase() || '';
          const existingEn = l.lookupEn?.trim().toLowerCase() || '';
          
          const sameAr = formAr && existingAr && formAr === existingAr;
          const sameEn = formEn && existingEn && formEn === existingEn;
          
          // Reject if different record AND (same Arabic OR same English)
          return isDifferentRecord && (sameAr || sameEn);
        });

        if (isDuplicate) {
          this.alertService.showErrorMessage({ messages: ['LOOKUP.DUPLICATE_NAME'] });
          return of(false);
        }
        return of(true);
      })
    );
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
  override prepareModel(model: Lookup, form: FormGroup): Lookup | Observable<Lookup> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }

  override buildForm() {
    this.form = this.fb.group(this.model.buildForm());
  }
  override saveFail(error: Error): void {}

  //#region ControlName
  get TypeArControl() {
    return this.form.get('lookupAr') as FormControl;
  }

  get TypeEnControl() {
    return this.form.get('lookupEn') as FormControl;
  }
  //#endregion
}
