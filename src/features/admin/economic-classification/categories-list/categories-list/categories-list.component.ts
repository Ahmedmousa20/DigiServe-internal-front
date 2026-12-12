import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PaginatorModule } from 'primeng/paginator';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { LanguageService } from '@/services/shared/language.service';
import { CategoriesListModalComponent } from '../categories-list-modal/categories-list-modal.component';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { Category } from '@/models/features/Economic/categories/categorie';
import { CategoryService } from '@/services/Econnomic/Category.service';
import { CategoryFilter } from '@/models/features/Economic/categories/category-filter';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { Group } from '@/models/features/Economic/Group';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { takeUntil } from 'rxjs';
import { GroupsListModalComponent } from '../../groups-list/groups-list-modal/groups-list-modal.component';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { GeniricStatusIconComponent } from '../../../../../shared/geniric-status-icon/geniric-status-icon.component';

@Component({
  selector: 'app-categories-list',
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
  templateUrl: './categories-list.component.html',
  styleUrl: './categories-list.component.scss',
})
export class CategoriesListComponent extends BaseListComponent<
  Category,
  CategoriesListModalComponent,
  CategoryService,
  CategoryFilter
> {
  /////////////////////////////////#region  injects
  categoryService = inject(CategoryService);
  dialog = inject(MatDialog);
  langServic = inject(LanguageService);
  route = inject(ActivatedRoute);
  //#endregion

  /////////////////////////////////#region  variables
  date2: Date | undefined;
  fKClassificationGroupId: number = 0;
  attendance!: Category[];
  value!: number;
  actions: MenuItem[] | undefined;
  languageService = inject(LanguageService);
  filterModel: CategoryFilter = new CategoryFilter();
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  declare group: Group;
  langEnum = LANGUAGE_ENUM;

  //#endregion

  override get service(): CategoryService {
    return this.categoryService;
  }

  override openDialog(model: Category): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    model.fKClassificationGroupId = this.fKClassificationGroupId;
    let dialogConfig: MatDialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      model: model,
      groupName:
        this.getCurrentLanguage() === this.langEnum.ENGLISH ? this.group.name : this.group.nameAr,
      viewMode: viewMode,
    };
    dialogConfig.width = this.dialogSize.width;
    dialogConfig.maxWidth = this.dialogSize.maxWidth;
    dialogConfig.disableClose = true;
    const dialogRef = this.matDialog.open(CategoriesListModalComponent as any, dialogConfig);

    dialogRef
      .afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe((result: DIALOG_ENUM) => {
        if (result && result == DIALOG_ENUM.OK) {
          this.loadList().subscribe({
            next: (response) => this.handleLoadListSuccess(response),
            error: this.handleLoadListError,
          });
        }
      });
  }
  addOrEditModel(category?: Category): void {
    this.openDialog(category ?? new Category());
  }

  override resetSearch(
    isStoredProcedure?: boolean,
    filterModel?: CategoryFilter | undefined
  ): void {
    this.filterModel = new CategoryFilter();
    this.filterModel.fKClassificationGroupId = Number(
      this.activatedRoute.snapshot.paramMap.get('id')
    );
    super.resetSearch(isStoredProcedure, this.filterModel);
  }

  override initListComponent(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.group = this.route.snapshot.data['list']?.group.data;
    this.fKClassificationGroupId = Number(id);
    this.filterModel.fKClassificationGroupId = this.fKClassificationGroupId;
  }

  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'GROUP.ECONOMIC_CLASSIFICATION_SECTION_GROUP' }];
  }

  protected override mapModelToExcelRow(model: Category): { [key: string]: any } {
    return {
      [this.translateService.instant('COMMON.ITEM_TITLE_ARABIC')]: model.nameAr,
      [this.translateService.instant('COMMON.ITEM_TITLE_ENGLISH')]: model.nameEn,
      [this.translateService.instant('COMMON.ACTIVATION_STATUS')]: model.isActive
        ? this.translateService.instant('COMMON.ACTIVE')
        : this.translateService.instant('COMMON.INACTIVE'),
    };
  }
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }
}
