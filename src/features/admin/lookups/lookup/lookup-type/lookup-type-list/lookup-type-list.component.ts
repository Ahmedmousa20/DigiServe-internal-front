import { Component, inject } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PaginatorModule } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import { LookupTypeModalComponent } from '../lookup-type-modal/lookup-type-modal.component';
import { BaseListComponent } from '@/abstracts/base-components/base-list/base-list.component';
import { LookupTypeService } from '@/services/lookups/LookupType/LookupType.service';
import { LookupTypeFilter } from '@/models/features/lookups/Lookup-type/lookup-type-filter';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { LookupType } from '@/models/features/lookups/Lookup-type/lookup-type';
import { TranslateModule } from '@ngx-translate/core';
import { GeniricStatusIconComponent } from '../../../../../../shared/geniric-status-icon/geniric-status-icon.component';

@Component({
  selector: 'app-lookup-type-list',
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
    TranslateModule,
    GeniricStatusIconComponent,
  ],
  templateUrl: './lookup-type-list.component.html',
  styleUrl: './lookup-type-list.component.scss',
})
export class LookupTypeListComponent extends BaseListComponent<
  LookupType,
  LookupTypeModalComponent,
  LookupTypeService,
  LookupTypeFilter
> {
  ////////////////////////////////////#region  Variables
  date2: Date | undefined;
  attendance!: any[];
  value!: number;
  actions: MenuItem[] | undefined;
  filterModel: LookupTypeFilter = new LookupTypeFilter();
  dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  //#endregion

  /////////////////////////////////////#region Services
  lookupTypeService = inject(LookupTypeService);
  route = inject(ActivatedRoute);
  dialog = inject(MatDialog);
  router = inject(Router);
  //#endregionz
    backToHome(): any {
    this.router.navigate(['/admin-home']);
  }

  //#region  Custome Function
  navigateToSubType(id: number, lookupType: LookupType) {
    this.router.navigate(['lookup', id]);
    sessionStorage.setItem('typeAr', lookupType.typeAr);
    sessionStorage.setItem('typeEn', lookupType.typeEn);
  }

  //#endregion

  override get service(): LookupTypeService {
    return this.lookupTypeService;
  }

  initListComponent(): void {}

  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'CITIES_PAGE.CITIES_LIST' }];
  }

  protected override mapModelToExcelRow(model: LookupType): { [key: string]: any } {
    return {
      [this.translateService.instant('LOOKUP_TYPE.NAME')]: model.typeAr,
      [this.translateService.instant('LOOKUP_TYPE.NAME_EN')]: model.typeEn,
      [this.translateService.instant('LINKED_ACCOUNT.STATUS')]:
       model.isActive ? this.translateService.instant('LINKED_ACCOUNT.ACTIVE') :
        this.translateService.instant('LINKED_ACCOUNT.INACTIVE'), 
    };
  }

  override openDialog(model: LookupType): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    this.openBaseDialog(LookupTypeModalComponent as any, model, viewMode);
  }

  addOrEditModel(lookupType?: LookupType): void {
    this.openDialog(lookupType ?? new LookupType());
  }

  // GetLookupByLookupTypeId() {
  //   this.lookupTypeService.GetLookupByLookupTypeId(1).subscribe((res) => {
  //   });
  // }

  // protected override getBreadcrumbKeys(): {
  //   labelKey: string;
  //   icon?: string;
  //   routerLink?: string;
  // }[] {
  //   throw new Error('Method not implemented.');
  // }

  // ngOnInit() {
  //   this.actions = [
  //     {
  //       label: 'استكمال الطلب ',
  //     },
  //     {
  //       label: 'نسخ الطلب',
  //     },
  //   ];
  //   this.items = [{ label: 'الرئيسية' }, { label: 'إدارة القوائم المرجعية' }];
  //   this.attendance = [
  //     {
  //       titleAr: 'سياستنا و خصوصيتنا',
  //       titleEn: 'Our Policy and Privacy',
  //     },
  //   ];
  // }

  // override onPageChange(event: PaginatorState) {
  //   this.first = event.first ?? 0;
  //   this.rows = event.rows ?? 10;
  // }
}
