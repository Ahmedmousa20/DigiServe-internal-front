import { Component, Inject, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { LAYOUT_DIRECTION_ENUM } from '@/enums/layout-direction-enum';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { TabsModule } from 'primeng/tabs';
import { TableModule } from 'primeng/table';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { DatePickerModule } from 'primeng/datepicker';
import { BasePopupComponent } from '@/abstracts/base-components/base-popup/base-popup.component';
import { LookupType } from '@/models/features/lookups/Lookup-type/lookup-type';
import { LookupTypeService } from '@/services/lookups/LookupType/LookupType.service';
import { LookupTypeFilter } from '@/models/features/lookups/Lookup-type/lookup-type-filter';
import { PaginationParams } from '@/models/shared/pagination-params';
import { Observable, of, switchMap } from 'rxjs';
import { AlertService } from '@/services/shared/alert.service';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ValidationMessagesComponent } from '../../../../../../shared/validation-message/validation-message.component';
import { TranslatePipe } from '@ngx-translate/core';
import { GenericCheckboxComponent } from '../../../../../../shared/geniric-checkbox/geniric-checkbox.component';

@Component({
  selector: 'app-lookup-type-modal',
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
    ValidationMessagesComponent,
    TranslatePipe,
    GenericCheckboxComponent,
  ],
  templateUrl: './lookup-type-modal.component.html',
  styleUrl: './lookup-type-modal.component.scss',
})
export class LookupTypeModalComponent extends BasePopupComponent<LookupType> implements OnInit {
  //#region Variables
  first: number = 0;
  rows: number = 10;
  isCreateMode = false;
  declare direction: LAYOUT_DIRECTION_ENUM;
  override model!: LookupType;
  override form!: FormGroup<any>;
  declare viewMode: ViewModeEnum;
  attendance!: any[];
  //#endregion

  //#region Services
  fb = inject(FormBuilder);
  alertService = inject(AlertService);
  lookupTypeService = inject(LookupTypeService);
  //#endregion

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
    super();
  }
  override close() {
    this.dialogRef.close();
  }
  override initPopup() {
    this.model = this.data.model;
    this.viewMode = this.data.viewMode;
    this.isCreateMode = this.viewMode == ViewModeEnum.CREATE;
  }
  override buildForm() {
    this.form = this.fb.group(this.model.buildForm());
  }
  override saveFail(error: Error): void {
    throw new Error('Method not implemented.');
  }
  override prepareModel(model: LookupType, form: FormGroup): LookupType | Observable<LookupType> {
    this.model = Object.assign(model, { ...form.value });
    return this.model;
  }
  onPageChange(event: PaginatorState) {
    this.first = event.first ?? 0;
    this.rows = event.rows ?? 10;
  }
  override beforeSave(model: LookupType, form: FormGroup): Observable<boolean> | boolean {
    if (!form.valid) {
      return false;
    }

    // Get values from form (not from model - model might not be updated yet)
    const formAr = form.get('typeAr')?.value?.trim().toLowerCase() || '';
    const formEn = form.get('typeEn')?.value?.trim().toLowerCase() || '';

    // Validate that both names are provided
    if (!formAr || !formEn) {
      return false;
    }

    const filter = new LookupTypeFilter();
    const params = new PaginationParams();
    params.pageNumber = 1;
    params.pageSize = 10000;

    return this.lookupTypeService.loadPaginated(params, filter as any).pipe(
      switchMap((res) => {
        // Check if Arabic name OR English name already exists
        const isDuplicate = res.list.some((lt) => {
          const isDifferentRecord = !model.id || lt.id !== model.id;
          const existingAr = lt.typeAr?.trim().toLowerCase() || '';
          const existingEn = lt.typeEn?.trim().toLowerCase() || '';
          
          const sameAr = formAr && existingAr && formAr === existingAr;
          const sameEn = formEn && existingEn && formEn === existingEn;
          
          // Reject if different record AND (same Arabic OR same English)
          return isDifferentRecord && (sameAr || sameEn);
        });

        if (isDuplicate) {
          this.alertService.showErrorMessage({ messages: ['LOOKUP_TYPE.DUPLICATE_NAME'] });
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

  // languageService = inject(LanguageService);
  // dialogRef = inject(DialogRef);

  // override ngOnInit() {

  //   this.direction =
  //     this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
  //       ? LAYOUT_DIRECTION_ENUM.LTR
  //       : LAYOUT_DIRECTION_ENUM.RTL;

  //   this.attendance = [
  //     {
  //       titleAr: 'سياستنا و خصوصيتنا',
  //       titleEn: 'Our Policy and Privacy',
  //     },
  //   ];
  // }

  //#region ControlName
  get TypeArControl() {
    return this.form.get('typeAr') as FormControl;
  }

  get TypeEnControl() {
    return this.form.get('typeEn') as FormControl;
  }
  //#endregion
}
