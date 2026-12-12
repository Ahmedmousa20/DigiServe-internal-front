import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { LookupModalComponent } from '../lookup-modal/lookup-modal.component';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { LookupService } from '@/services/lookups/Lookup/lookup.service';
import { LookupFilter } from '@/models/features/lookups/Lookup/lookup.filter';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { GeniricStatusIconComponent } from '../../../../../../shared/geniric-status-icon/geniric-status-icon.component';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LocalStorageService } from '@/services/shared/local-storage.service';
import { AlertService } from '@/services/shared/alert.service';
import { LOCALSTORAGE_ENUM } from '@/enums/local-storage-enum';

@Component({
  selector: 'app-lookup-list',
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    CommonModule,
    PaginatorModule,
    DatePickerModule,
    FormsModule,
    Select,
    TabsModule,
    FormsModule,
    RatingModule,
    TranslatePipe,
    GeniricStatusIconComponent,
  ],
  templateUrl: './lookup-list.component.html',
  styleUrl: './lookup-list.component.scss',
})
export class LookupListComponent extends BaseListComponent<
  Lookup,
  LookupModalComponent,
  LookupService,
  LookupFilter
> {
  //////////////////////////#region  variables
  date2: Date | undefined;
  value!: number;
  fkLookupTypeId: any;
  actions: MenuItem[] | undefined;
  filterModel: LookupFilter = new LookupFilter();
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  //#endregion

  /////////////////////////////////#region  injects
  localStorageService = inject(LocalStorageService);
  lookupService = inject(LookupService);
  override activatedRoute = inject(ActivatedRoute);
  dialog = inject(MatDialog);
  langServic = inject(LanguageService);
  alertService = inject(AlertService);
  //#endregion

  //#region Custome Functions
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }

  getSubLookupName() {
    this.localStorageService.set(LOCALSTORAGE_ENUM.LOOKUP_TYPE_ID, this.fkLookupTypeId);
    return this.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? (sessionStorage.getItem('typeEn') ?? '')
      : (sessionStorage.getItem('typeAr') ?? '');
  }
  //#endregion

  ReturnToHome() {
    this.routerService.navigate(['lookup-type']);
  }

  override get service(): LookupService {
    return this.lookupService;
  }

  onAddClick(): void {
    if (this.fkLookupTypeId !== 10) {
      const errorObject = { messages: ['COMMON.NOT_ALLOWED_SUBLOOKUP'] };
      this.alertService.showErrorMessage(errorObject);
      return;
    }
    //  this.addOrEditModel();
  }

  navigateToSubType(id: number, subLookup: Lookup) {
    if (this.fkLookupTypeId !== 10) {
      this.onAddClick();
    } else {
      this.routerService.navigate(['sub-lookup', id]);
      sessionStorage.setItem('typeAr', subLookup.lookupAr);
      sessionStorage.setItem('typeEn', subLookup.lookupEn);
    }
  }

  override resetSearch(isStoredProcedure?: boolean, filterModel?: LookupFilter | undefined): void {
    this.filterModel = new LookupFilter();
    this.filterModel.fkLookupTypeId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    super.resetSearch(isStoredProcedure, this.filterModel);
  }

  override initListComponent(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.fkLookupTypeId = +idParam;
        this.filterModel.fkLookupTypeId = this.fkLookupTypeId;
      }
    });
  }

  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'SIDE_MENU.ABOUT_US' }];
  }

  override openDialog(model: Lookup): void {
    model.fkLookupTypeId = this.fkLookupTypeId;
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    this.openBaseDialog(LookupModalComponent as any, model, viewMode, true);
  }

  addOrEditModel(lookup?: Lookup): void {
    this.openDialog(lookup ?? new Lookup());
  }

  protected override mapModelToExcelRow(model: Lookup): { [key: string]: any } {
    return {
      [this.translateService.instant('COMMON.ITEM_TITLE_ARABIC')]: model.lookupAr,
      [this.translateService.instant('COMMON.ITEM_TITLE_ENGLISH')]: model.lookupEn,
      [this.translateService.instant('COMMON.ACTIVATION_STATUS')]: model.isActive
        ? this.translateService.instant('COMMON.ACTIVE')
        : this.translateService.instant('COMMON.INACTIVE'),
    };
  }

  override onPageChange(lookup: PaginatorState, isStoredProcedure?: boolean): void {
    this.filterModel.fkLookupTypeId = this.fkLookupTypeId;
    super.onPageChange(lookup, isStoredProcedure, 'fkLookupTypeId');
  }
}
