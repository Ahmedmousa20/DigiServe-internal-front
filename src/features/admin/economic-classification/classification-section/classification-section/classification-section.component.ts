import { Component, inject } from '@angular/core';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PaginatorModule } from 'primeng/paginator';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { ClassificationSectionModalComponent } from '../classification-section-modal/classification-section-modal.component';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { EconomicSection } from '@/models/features/economic-classification/economic-section';
import { EconomicSectionService } from '@/services/features/economic-classification/economic-section.service';
import { EconomicSectionFilter } from '@/models/features/economic-classification/economic-section-filter';
import { TranslatePipe } from '@ngx-translate/core';
import { InputRestrictionDirective } from '../../../../../shared/directives/input-restriction.directive';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ACCOUNT_STATUS_OPTIONS, AccountStatusOption } from '@/enums/account-status-option';
import { Select } from 'primeng/select';

@Component({
  selector: 'app-classification-section',
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    CommonModule,
    PaginatorModule,
    DatePickerModule,
    FormsModule,
    TabsModule,
    FormsModule,
    RatingModule,
    TranslatePipe,
    InputRestrictionDirective,
    Select,
  ],
  templateUrl: './classification-section.component.html',
  styleUrl: './classification-section.component.scss',
})
export class ClassificationSectionComponent extends BaseListComponent<
  EconomicSection,
  ClassificationSectionModalComponent,
  EconomicSectionService,
  EconomicSectionFilter
> {
  override dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  economicsectionService = inject(EconomicSectionService);
  router = inject(Router);
  filterModel: EconomicSectionFilter = new EconomicSectionFilter();
  accountStatusOptions: AccountStatusOption[] = ACCOUNT_STATUS_OPTIONS;

  override get service() {
    return this.economicsectionService;
  }

  override initListComponent(): void {}
  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'ECONOMIC_SECTION_PAGE.TITLE' }];
  }

  override openDialog(model: EconomicSection): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    this.openBaseDialog(ClassificationSectionModalComponent as any, model, viewMode);
  }

  addOrEditModel(economicsection?: EconomicSection): void {
    this.openDialog(economicsection ?? new EconomicSection());
  }

  protected override mapModelToExcelRow(model: EconomicSection): { [key: string]: any } {
    return {
      [this.translateService.instant('ECONOMIC_SECTIONS_PAGE.ECONOMICSECTION_IN_ARABIC')]:
        model.nameAr,
      [this.translateService.instant('ECONOMIC_SECTIONS_PAGE.ECONOMICSECTION_IN_ENGLISH')]:
        model.nameEn,
    };
  }
  get langOptionLabel(): string {
    const lang = this.langService.getCurrentLanguage();
    return lang === LANGUAGE_ENUM.ARABIC ? 'nameAr' : 'nameEn';
  }

  goToGroup(economicsectionId: number) {
    this.routerService.navigate(['/groups-list', economicsectionId]);
  }
}
