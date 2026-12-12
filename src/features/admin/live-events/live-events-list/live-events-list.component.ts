import { Component, inject } from '@angular/core';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { TableModule } from 'primeng/table';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { MatDialog } from '@angular/material/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { FormsModule } from '@angular/forms';
import { TabsModule } from 'primeng/tabs';
import { RatingModule } from 'primeng/rating';
import {
  BaseListComponent,
  FilterEntry,
} from '@/abstracts/base-components/base-list/base-list.component';
import { AccountStatusOption, ACCOUNT_STATUS_OPTIONS } from '@/enums/account-status-option';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ViewModeEnum } from '@/enums/view-mode-enum';
import { LiveEvent } from '@/models/features/live-events/live-events';
import { LiveEventFilter } from '@/models/features/live-events/live-events-filter';
import { LiveEventService } from '@/services/features/live-events/live-event.service';
import { ClassificationSectionModalComponent } from '../../economic-classification/classification-section/classification-section-modal/classification-section-modal.component';
import { TranslatePipe } from '@ngx-translate/core';
import { ServiceService } from '@/services/features/service.service';
import { BaseLookupModel } from '../../lookups/base-lookup-model';
import { DynamicNavigationService } from '@/services/features/application-inbox-request/dynamic-navigation.Service';
import { REQUEST_PROCESS_TYPE_ENUM } from '@/enums/request-process-type-enum';
@Component({
  selector: 'app-live-events-list',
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
  ],
  templateUrl: './live-events-list.component.html',
  styleUrl: './live-events-list.component.scss',
  providers: [DatePipe],
})
export class LiveEventsListComponent extends BaseListComponent<
  LiveEvent,
  any, // No dialog for now, replace if needed
  LiveEventService,
  LiveEventFilter
> {
  override dialogSize = {
    width: '100%',
    maxWidth: '600px',
  };
  serviceService = inject(ServiceService);
  liveEventService = inject(LiveEventService);
  router = inject(Router);
  filterModel: LiveEventFilter = new LiveEventFilter();
  services: BaseLookupModel[] = [];
  nav = inject(DynamicNavigationService);
  datePipe = inject(DatePipe);

  override get service() {
    return this.liveEventService;
  }

  override initListComponent(): void {
    this.serviceService.load().subscribe((res) => {
      this.services = res;
      this.services = this.services.filter(
        (item: any) => item.isActive && item.parentServiceId !== null
      );
    });
  }
  protected override getBreadcrumbKeys() {
    return [{ labelKey: 'LIVE_EVENT_PAGE.TITLE' }];
  }

  override openDialog(model: LiveEvent): void {
    const viewMode = model.id ? ViewModeEnum.EDIT : ViewModeEnum.CREATE;
    this.openBaseDialog(ClassificationSectionModalComponent as any, model, viewMode);
  }

  addOrEditModel(liveEvent?: LiveEvent): void {
    this.openDialog(liveEvent ?? new LiveEvent());
  }

  protected override mapModelToExcelRow(model: LiveEvent): { [key: string]: any } {
    return {
      [this.translateService.instant('LIVE_EVENT_PAGE.LICENSE_NUMBER')]: model.applicationNumber,
      [this.translateService.instant('LIVE_EVENT_PAGE.EVENT_NAME')]: model.getEventName(),
      [this.translateService.instant('LIVE_EVENT_PAGE.EVENT_TYPE')]: model.getServiceName(),
      [this.translateService.instant('LIVE_EVENT_PAGE.CITY')]: model.getCityName(),
      [this.translateService.instant('LIVE_EVENT_PAGE.HOST_VENUE')]: model.getHostPlaceName(),
      [this.translateService.instant('LIVE_EVENT_PAGE.ORGANIZER_NAME')]: model.getEntityName(),
      [this.translateService.instant('LIVE_EVENT_PAGE.EVENT_DATE')]:
        `${this.datePipe.transform(model.issueDate, 'dd/MM/yyyy')} - ${this.datePipe.transform(model.dueDate, 'dd/MM/yyyy')}`,
    };
  }

  get langOptionLabel(): string {
    const lang = this.langService.getCurrentLanguage();
    return lang === LANGUAGE_ENUM.ARABIC ? 'nameAr' : 'nameEn';
  }
  set dateFrom(value: Date | null) {
    this.filterModel.dateFrom = value;

    // If dateTo is before dateFrom, reset or adjust it
    if (this.filterModel.dateTo && value && this.filterModel.dateTo < value) {
      this.filterModel.dateTo = null; // or set it to value
    }
  }
  get dateFrom(): Date | null | undefined {
    return this.filterModel.dateFrom;
  }
  getPropertyName() {
    return this.langService.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH ? 'nameEn' : 'nameAr';
  }
  goToDetails(request: any) {
    // live events carry no processId, they always map back to the original new request
    this.nav.navigate(request, REQUEST_PROCESS_TYPE_ENUM.NEW);
  }

  override goToHome() {
    this.routerService.navigate(['/admin-home']);
  }
}
