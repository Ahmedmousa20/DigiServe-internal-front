import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { LanguageService } from '@/services/shared/language.service';
import { GroupsListModalComponent } from '../groups-list-modal/groups-list-modal.component';
import { Group } from '@/models/features/Economic/Group';
import { GroupService } from '@/services/Econnomic/Group.service';
import { GroupFilter } from '@/models/features/Economic/Group-filter';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { GeniricStatusIconComponent } from '../../../../../shared/geniric-status-icon/geniric-status-icon.component';
import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { DIALOG_ENUM } from '@/enums/dialog-enum';
import { takeUntil } from 'rxjs';

@Component({
  selector: 'app-groups-list',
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
  templateUrl: './groups-list.component.html',
  styleUrl: './groups-list.component.scss',
})
export class GroupsListComponent extends BaseListComponent<
  Group,
  GroupsListModalComponent,
  GroupService,
  GroupFilter
> {
  /////////////////////////////////#region  injects
  groupService = inject(GroupService);
  dialog = inject(MatDialog);
  langServic = inject(LanguageService);
  route = inject(ActivatedRoute);
  languageService = inject(LanguageService);
  router = inject(Router);
  //#endregion

  /////////////////////////////////#region  variables
  date2: Date | undefined;
  sectionId: number = 0;
  attendance!: Group[];
  value!: number;
  actions: MenuItem[] | undefined;
  filterModel: GroupFilter = new GroupFilter();
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  declare section: EconomicSection;
  langEnum = LANGUAGE_ENUM;
  //#endregion

  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }
  goToCategories(id: number): void {
    this.router.navigate(['/categories-list', id]);
  }

  override get service(): GroupService {
    return this.groupService;
  }

  override openDialog(model: Group): void {
    model.sectionId = this.sectionId;
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    let dialogConfig: MatDialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      model: model,
      sectionName:
        this.getCurrentLanguage() === this.langEnum.ENGLISH
          ? this.section.nameEn
          : this.section.nameAr,
      viewMode: viewMode,
    };
    dialogConfig.width = this.dialogSize.width;
    dialogConfig.maxWidth = this.dialogSize.maxWidth;
    dialogConfig.disableClose = true;
    const dialogRef = this.matDialog.open(GroupsListModalComponent as any, dialogConfig);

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

  addOrEditModel(group?: Group): void {
    this.openDialog(group ?? new Group());
  }

  override resetSearch(isStoredProcedure?: boolean, filterModel?: GroupFilter | undefined): void {
    this.filterModel = new GroupFilter();
    this.filterModel.sectionId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    super.resetSearch(isStoredProcedure, this.filterModel);
  }

  override initListComponent(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.section = this.route.snapshot.data['list']?.section.data;
    this.sectionId = Number(id);
    this.filterModel.sectionId = this.sectionId;
  }

  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'GROUP.ECONOMIC_CLASSIFICATION_SECTION_GROUP' }];
  }
  getcurrentLang() {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  protected override mapModelToExcelRow(model: Group): { [key: string]: any } {
    return {
      [this.translateService.instant('COMMON.ITEM_TITLE_ARABIC')]: model.nameAr,
      [this.translateService.instant('COMMON.ITEM_TITLE_ENGLISH')]: model.name,
      [this.translateService.instant('COMMON.ACTIVATION_STATUS')]: model.isActive
        ? this.translateService.instant('COMMON.ACTIVE')
        : this.translateService.instant('COMMON.INACTIVE'),
    };
  }
}
