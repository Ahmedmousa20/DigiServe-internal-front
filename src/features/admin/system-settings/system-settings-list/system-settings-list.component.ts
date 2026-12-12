import { Component, inject } from '@angular/core';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PaginatorModule } from 'primeng/paginator';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';
import { SystemSettingFilter } from '@/models/features/setting/SystemSetting/system-setting-filter';
import { SystemSettingService } from '@/services/setting/system-setting.service';
import { ClassificationSectionModalComponent } from '../../economic-classification/classification-section/classification-section-modal/classification-section-modal.component';
import { TranslatePipe } from '@ngx-translate/core';
import { SYSTEM_SETTING_OPTIONS, SystemSettingOption } from '@/enums/system-setting-option';
import { SystemSettingsModalComponent } from '../system-settings-modal/system-settings-modal.component';

@Component({
  selector: 'app-system-settings-list',
  imports: [
    PageBreadcrumbComponent,
    InputTextModule,
    TableModule,
    CommonModule,
    RouterModule,
    CommonModule,
    PaginatorModule,
    FormsModule,
    Select,
    TabsModule,
    FormsModule,
    RatingModule,
    TranslatePipe,
  ],
  templateUrl: './system-settings-list.component.html',
  styleUrl: './system-settings-list.component.scss',
})
export class SystemSettingsListComponent extends BaseListComponent<
  SystemSetting,
  ClassificationSectionModalComponent,
  SystemSettingService,
  SystemSettingFilter
> {
  override dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  systemsettingService = inject(SystemSettingService);
  router = inject(Router);
  filterModel: SystemSettingFilter = new SystemSettingFilter();
  systemSettingOptions: SystemSettingOption[] = SYSTEM_SETTING_OPTIONS;

  override get service() {
    return this.systemsettingService;
  }

  override initListComponent(): void {}
  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'SYSTEM_SETTINGS_PAGE.TITLE' }];
  }

  override openDialog(model: SystemSetting): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    this.openBaseDialog(SystemSettingsModalComponent as any, model, viewMode);
  }

  addOrEditModel(systemsetting?: SystemSetting): void {
    this.openDialog(systemsetting ?? new SystemSetting());
  }

  protected override mapModelToExcelRow(model: SystemSetting): { [key: string]: any } {
    return {
      [this.translateService.instant('SYSTEM_SETTINGS_PAGE.NAME_AR')]: model.nameAr,
      [this.translateService.instant('SYSTEM_SETTINGS_PAGE.NAME_EN')]: model.nameEn,
      [this.translateService.instant('SYSTEM_SETTINGS_PAGE.TYPE')]: model.getTypeName(),
      [this.translateService.instant('SYSTEM_SETTINGS_PAGE.VALUE')]: model.value,
    };
  }
  get langOptionLabel(): string {
    const lang = this.langService.getCurrentLanguage();
    return lang === LANGUAGE_ENUM.ARABIC ? 'nameAr' : 'nameEn';
  }
}
