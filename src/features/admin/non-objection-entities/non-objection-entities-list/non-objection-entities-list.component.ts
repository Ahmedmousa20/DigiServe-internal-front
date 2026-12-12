import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { LanguageService } from '@/services/shared/language.service';
import { NonObjectionEntitiesModalComponent } from '../non-objection-entities-modal/non-objection-entities-modal.component';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { NonObjection } from '@/models/features/setting/NonObjection/NonObjection';
import { NonObjectionService } from '@/services/setting/NonObjection/NonObjection.service';
import { NonObjectionFilter } from '@/models/features/setting/NonObjection/NonObjection.filter';
import { TranslatePipe } from '@ngx-translate/core';
import { GeniricStatusIconComponent } from '../../../../shared/geniric-status-icon/geniric-status-icon.component';
import { EnumValue } from '@/models/features/setting/enumValue';
import { BreedCrumbComponent } from '../../../../shared/breed-crumb/breed-crumb.component';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { LANGUAGE_ENUM } from '@/enums/language-enum';

@Component({
  selector: 'app-non-objection-entities-list',
  imports: [
    InputTextModule,
    TableModule,
    CommonModule,
    RouterModule,
    CommonModule,
    PaginatorModule,
    DatePickerModule,
    FormsModule,
    Select,
    TabsModule,
    FormsModule,
    TranslatePipe,
    GeniricStatusIconComponent,
    RatingModule,
    BreedCrumbComponent,
  ],
  templateUrl: './non-objection-entities-list.component.html',
  styleUrl: './non-objection-entities-list.component.scss',
})
export class NonObjectionEntitiesListComponent extends BaseListComponent<
  NonObjection,
  NonObjectionEntitiesModalComponent,
  NonObjectionService,
  NonObjectionFilter
> {
  //////////////////////////#region  variables
  enumValueOptions: any[] = [];
  enumValue: EnumValue[] = [];
  non_objection: NonObjection = new NonObjection();
  date2: Date | undefined;
  value!: number;
  FkLookupId: any;
  actions: MenuItem[] | undefined;
  filterModel: NonObjectionFilter = new NonObjectionFilter();
  items: MenuItem[] | undefined;
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  //#endregion

  /////////////////////////////////#region  injects
  nonObjectionService = inject(NonObjectionService);
  override activatedRoute = inject(ActivatedRoute);
  dialog = inject(MatDialog);
  langServic = inject(LanguageService);
  languageService = inject(LanguageService);
  //#endregion

  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }

  override get service(): NonObjectionService {
    return this.nonObjectionService;
  }

  override initListComponent(): void {
    this.list = this.activatedRoute.snapshot.data['list'].list.list;
    const resolvedData = this.activatedRoute.snapshot.data['list'];
    this.enumValue = resolvedData?.enumValues ?? [];
    this.enumValueOptions = this.enumValue.map((x) => ({
      label: this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH ? x.nameEn : x.nameAr,
      value: x.id,
    }));
    this.paginationInfo = this.activatedRoute.snapshot.data['list'].list.paginationInfo;

  }
  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'NONE_OBJECTION.TITLE' }];
  }

  addOrEditModel(nonObjection?: NonObjection): void {
    this.openDialog(nonObjection ?? new NonObjection());
  }

  protected override mapModelToExcelRow(model: NonObjection): { [key: string]: any } {
    return {
      [this.translateService.instant('NONE_OBJECTION.NAME_AR')]: model.nameAr,
      [this.translateService.instant('NONE_OBJECTION.NAME_EN')]: model.nameEn,
      [this.translateService.instant('NONE_OBJECTION.EMAIL')]: model.email,
      [this.translateService.instant('NONE_OBJECTION.ENTITY_CATEGORY')]:
        this.getCurrentLanguage() == 'en' ? model.enumValueEn : model.enumValueAr,
      [this.translateService.instant('COMMON.ACTIVATION_STATUS')]: model.isActive
        ? this.translateService.instant('COMMON.ACTIVE')
        : this.translateService.instant('COMMON.INACTIVE'),
    };
  }

  override onPageChange(nonObjection: PaginatorState, isStoredProcedure?: boolean): void {
    super.onPageChange(nonObjection, isStoredProcedure);
  }

  override openDialog(model: NonObjection): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    const enumvals = { enumvalue: this.enumValue };
    //true on last parameter of openBaseDialog to load sp list not the list
    this.openBaseDialog(NonObjectionEntitiesModalComponent as any, model, viewMode, false, enumvals);
  }
}
