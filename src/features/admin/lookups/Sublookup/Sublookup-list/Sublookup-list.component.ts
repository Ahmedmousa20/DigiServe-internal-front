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
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { GeniricStatusIconComponent } from '../../../../../shared/geniric-status-icon/geniric-status-icon.component';
import { SubLookupFilter } from '@/models/features/lookups/SubLookup/Sublookup.filter';
import { SubLookupService } from '@/services/lookups/SubLookup/Sublookup.service';
import { SubLookup } from '@/models/features/lookups/SubLookup/Sublookup';
import { SubLookupModalComponent } from '../Sublookup-modal/Sublookup-modal.component';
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
  templateUrl: './Sublookup-list.component.html',
  styleUrl: './Sublookup-list.component.scss',
})
export class SubLookupListComponent extends BaseListComponent<
  SubLookup,
  SubLookupModalComponent,
  SubLookupService,
  SubLookupFilter
> {
  //////////////////////////#region  variables
  date2: Date | undefined;
  value!: number;
  FkLookupId: any;
  lookup_type_id: any;

  /** current lookup type id (route parameter) */
  get lookupTypeId(): number {
    return this.FkLookupId;
  }
  actions: MenuItem[] | undefined;
  filterModel: SubLookupFilter = new SubLookupFilter();
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  //#endregion

  /////////////////////////////////#region  injects
  localStorageService = inject(LocalStorageService);
  SublookupService = inject(SubLookupService);
  override activatedRoute = inject(ActivatedRoute);
  dialog = inject(MatDialog);
  langServic = inject(LanguageService);
  alertService = inject(AlertService);
  //#endregion

  //#region Custome Functions
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }

  navigateToSubType(id: number, subLookup: SubLookup) {
    this.routerService.navigate(['lookup', id]);
    sessionStorage.setItem('typeAr', subLookup.subLookupAr);
    sessionStorage.setItem('typeEn', subLookup.subLookupEn);
  }

  getSubLookupName() {
    return this.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? (sessionStorage.getItem('typeEn') ?? '')
      : (sessionStorage.getItem('typeAr') ?? '');
  }
  //#endregion

  ReturnToHome() {
    this.routerService.navigate(['lookup', this.lookup_type_id]);
  }

  override get service(): SubLookupService {
    return this.SublookupService;
  }

  override resetSearch(
    isStoredProcedure?: boolean,
    filterModel?: SubLookupFilter | undefined
  ): void {
    this.filterModel = new SubLookupFilter();
    this.filterModel.fkLookupId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    super.resetSearch(false, this.filterModel);
  }

  override initListComponent(): void {
    this.lookup_type_id = this.localStorageService.get(LOCALSTORAGE_ENUM.LOOKUP_TYPE_ID);
    this.activatedRoute.paramMap.subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.FkLookupId = +idParam;
        this.filterModel.fkLookupId = this.FkLookupId;
      }
    });
  }

  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'SIDE_MENU.ABOUT_US' }];
  }

  override openDialog(model: SubLookup): void {
    // Only allow sublookup modal if lookup type is NOT id=10
    if (this.FkLookupId === 10) {
      return;
    }
    const obj = Object.assign(new SubLookup(), model);
    obj.fkLookupId = this.FkLookupId;
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    this.openBaseDialog(SubLookupModalComponent as any, obj, viewMode);
  }

  addOrEditModel(sublookup?: SubLookup): void {
    this.openDialog(sublookup ?? new SubLookup());
  }

  /** clicked add button - validate lookup type before opening modal */
  onAddClick(): void {
    if (this.lookup_type_id !== 10) {
      const errorObject = { messages: ['COMMON.NOT_ALLOWED_SUBLOOKUP'] };
      this.alertService.showErrorMessage(errorObject);
      return;
    }
    this.addOrEditModel();
  }

  protected override mapModelToExcelRow(model: SubLookup): { [key: string]: any } {
    return {
      [this.translateService.instant('COMMON.ITEM_TITLE_ARABIC')]: model.subLookupAr,
      [this.translateService.instant('COMMON.ITEM_TITLE_ENGLISH')]: model.subLookupEn,
      [this.translateService.instant('COMMON.ACTIVATION_STATUS')]: model.isActive
        ? this.translateService.instant('COMMON.ACTIVE')
        : this.translateService.instant('COMMON.INACTIVE'),
    };
  }

  override onPageChange(lookup: PaginatorState, isStoredProcedure?: boolean): void {
    this.filterModel.fkLookupId = this.FkLookupId;
    super.onPageChange(lookup, isStoredProcedure, 'FkLookupId');
  }
}
