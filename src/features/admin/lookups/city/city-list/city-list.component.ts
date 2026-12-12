import { Component, inject } from '@angular/core';
import { PaginatorModule } from 'primeng/paginator';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { CityPopupComponent } from '../city-popup/city-popup.component';
import { City } from '@/models/features/lookups/city/city';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { CityFilter } from '@/models/features/lookups/city/city-filter';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { CommonModule } from '@angular/common';
import { CityService } from '@/services/lookups/city.service';
import { BaseLookupModel } from '../../base-lookup-model';
import { RegionService } from '@/services/lookups/region.service';

@Component({
  selector: 'app-city-list',
  imports: [
    PageBreadcrumbComponent,
    TableModule,
    PaginatorModule,
    InputTextModule,
    FormsModule,
    TranslatePipe,
    CommonModule,
  ],
  providers: [CityService],
  templateUrl: './city-list.component.html',
  styleUrl: './city-list.component.scss',
})
export class CityListComponent extends BaseListComponent<
  City,
  CityPopupComponent,
  CityService,
  CityFilter
> {
  override dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  cityService = inject(CityService);
  filterModel: CityFilter = new CityFilter();
  regions: BaseLookupModel[] = [];
  regionService = inject(RegionService);

  override get service() {
    return this.cityService;
  }

  override initListComponent(): void {
    this.regionService.getLookup().subscribe((res: BaseLookupModel[]) => {
      this.regions = res;
    });
  }
  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'CITIES_PAGE.CITIES_LIST' }];
  }

  override openDialog(model: City): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    const lookups = { regions: this.regions };
    this.openBaseDialog(CityPopupComponent as any, model, viewMode,false, lookups);
  }

  addOrEditModel(city?: City): void {
    this.openDialog(city ?? new City());
  }

  protected override mapModelToExcelRow(model: City): { [key: string]: any } {
    const regionNameAr = this.regions.find((r) => r.id === model.fkRegionId)?.nameAr ?? '';
    const regionName = this.regions.find((r) => r.id === model.fkRegionId)?.name ?? '';

    return {
      [this.translateService.instant('CITIES_PAGE.CITY_IN_ARABIC')]: model.nameAr,
      [this.translateService.instant('CITIES_PAGE.CITY_IN_ENGLISH')]: model.name,
    };
  }
}
