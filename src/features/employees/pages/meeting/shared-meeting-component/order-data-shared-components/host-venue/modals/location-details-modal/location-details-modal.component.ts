import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LocationRequestModel } from '@/models/features/applicationInboxRequest/location-request';
import { LocationRequestsFilter } from '@/models/features/applicationInboxRequest/location-requests-filter';
import { LocationAccountDetailsModel } from '@/models/features/linked-accounts/location-account-details';
import { PaginationParams } from '@/models/shared/pagination-params';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { CapabilitiesHeadquarterService } from '@/services/features/linked-account/capabilities-headquarter.service';
import { AlertService } from '@/services/shared/alert.service';
import { LanguageService } from '@/services/shared/language.service';
import { formatDateToISO, resolveStatusStyle, StatusStyle } from '@/utils/general-helper';
import { CustomValidators } from '@/validators/custom-validators';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import * as XLSX from 'xlsx';

/** يُمرر معرف المقر إما كرقم مباشر أو داخل كائن */
export type LocationDetailsModalData = number | { locationId: number };

@Component({
  selector: 'app-location-details-modal',
  imports: [
    CommonModule,
    FormsModule,
    TranslateModule,
    TableModule,
    TabsModule,
    PaginatorModule,
    DatePickerModule,
    InputTextModule,
  ],
  templateUrl: './location-details-modal.component.html',
  styleUrl: './location-details-modal.component.scss',
})
export class LocationDetailsModalComponent implements OnInit {
  private readonly dialogRef = inject(MatDialogRef<LocationDetailsModalComponent>);
  private readonly data = inject<LocationDetailsModalData | null>(MAT_DIALOG_DATA, {
    optional: true,
  });
  private readonly languageService = inject(LanguageService);
  private readonly alertService = inject(AlertService);
  private readonly translateService = inject(TranslateService);
  private readonly capabilitiesHeadquarterService = inject(CapabilitiesHeadquarterService);
  private readonly applicationInboxRequestService = inject(ApplicationInboxRequestService);

  locationId!: number;
  tabValue: string = '0';

  // بيانات الحساب و بيانات المقر
  accountDetails: LocationAccountDetailsModel | null = null;
  isLoadingDetails: boolean = false;

  // سجل الطلبات
  requests: LocationRequestModel[] = [];
  isLoadingRequests: boolean = false;
  isExporting: boolean = false;
  private requestsLoaded: boolean = false;

  first: number = 0;
  rows: number = 10;
  totalRecords: number = 0;
  paginationParams: PaginationParams = new PaginationParams();

  // تصفية البحث
  applicationNumber: string | null = null;
  eventName: string | null = null;
  eventDateFrom: Date | null = null;
  eventDateTo: Date | null = null;

  underProcessingStatuses: number[] = [
    APPLICATION_STATUS_ENUM.UnderProcessing,
    APPLICATION_STATUS_ENUM.PendingRequestSelection,
    APPLICATION_STATUS_ENUM.AwaitingResponsibleDecision,
    APPLICATION_STATUS_ENUM.AwaitingManagerDecision,
    APPLICATION_STATUS_ENUM.AwaitingGeneralManagerDecision,
    APPLICATION_STATUS_ENUM.ReturnedAfterCompletingRequirements,
    APPLICATION_STATUS_ENUM.AwaitingModification,
    APPLICATION_STATUS_ENUM.ReturnedAfterModification,
  ];

  ngOnInit(): void {
    this.locationId = (typeof this.data === 'number' ? this.data : this.data?.locationId) as number;
    this.loadAccountDetails();
  }

  /** ترجمة الحقول ثنائية اللغة (nameAr / nameEn ...) */
  translate(item: any, property: string): string {
    return this.languageService.getPropretyArAndEnDynamic(item, property);
  }

  loadAccountDetails(): void {
    if (!this.locationId) return;

    this.isLoadingDetails = true;
    this.capabilitiesHeadquarterService.getLocationDataById(this.locationId).subscribe({
      next: (result) => {
        this.accountDetails = result;
        this.isLoadingDetails = false;
      },
      error: () => {
        this.isLoadingDetails = false;
      },
    });
  }

  /** سجل الطلبات يُحمّل عند فتح التبويب لأول مرة فقط */
  onTabChange(value: string | number): void {
    this.tabValue = String(value);
    if (this.tabValue === '1' && !this.requestsLoaded) {
      this.loadRequests();
    }
  }

  /** تصفية البحث الحالية - تُستخدم في الجدول و في تصدير الاكسل */
  private buildFilter(): LocationRequestsFilter {
    return {
      applicationNumber: this.applicationNumber || null,
      eventName: this.eventName || null,
      eventDateFrom: formatDateToISO(this.eventDateFrom) ?? null,
      eventDateTo: formatDateToISO(this.eventDateTo) ?? null,
    };
  }

  loadRequests(): void {
    if (!this.locationId) return;

    this.isLoadingRequests = true;
    this.applicationInboxRequestService
      .getLocationRequests(this.locationId, this.paginationParams, this.buildFilter())
      .subscribe({
        next: (result) => {
          this.requests = result.list ?? [];
          this.totalRecords = result.paginationInfo?.totalItems ?? 0;
          this.rows = this.paginationParams.pageSize;
          this.first = (this.paginationParams.pageNumber - 1) * this.paginationParams.pageSize;
          this.requestsLoaded = true;
          this.isLoadingRequests = false;
        },
        error: () => {
          this.requests = [];
          this.totalRecords = 0;
          this.requestsLoaded = true;
          this.isLoadingRequests = false;
        },
      });
  }

  search(): void {
    this.paginationParams.pageNumber = 1;
    this.first = 0;
    this.loadRequests();
  }

  reset(): void {
    this.applicationNumber = null;
    this.eventName = null;
    this.eventDateFrom = null;
    this.eventDateTo = null;
    this.paginationParams = new PaginationParams();
    this.first = 0;
    this.loadRequests();
  }

  /** اتجاه الترتيب الحالي بصيغة PrimeNG - تنازلي هو الافتراضي */
  get sortOrder(): number {
    return this.paginationParams.sortDir === 'ASC' ? 1 : -1;
  }

  /** الترتيب يتم على الخادم - الترتيب بالتاريخ فقط دون الوقت */
  sortTable(event: any): void {
    if (!event?.sortField) return;

    const orderBy = event.sortField;
    const sortDir = event.sortOrder === 1 ? 'ASC' : 'DESC';
    if (orderBy === this.paginationParams.orderBy && sortDir === this.paginationParams.sortDir) {
      return;
    }

    this.paginationParams.orderBy = orderBy;
    this.paginationParams.sortDir = sortDir;
    this.search();
  }

  onPageChange(event: PaginatorState): void {
    this.first = event.first ?? 0;
    this.rows = event.rows ?? this.rows;
    this.paginationParams.pageNumber = Math.floor(this.first / this.rows) + 1;
    this.paginationParams.pageSize = this.rows;
    this.loadRequests();
  }

  getStatusStyle(statusId: number): StatusStyle {
    return resolveStatusStyle(statusId, APPLICATION_STATUS_ENUM, this.underProcessingStatuses);
  }

  /**
   * تصدير كل نتائج البحث - و ليس الصفحة المعروضة فقط - مع تطبيق التصفية الحالية
   */
  exportExcel(fileName: string = 'location-requests.xlsx'): void {
    if (!this.locationId || this.isExporting) return;

    // نفس التصفية و الترتيب المطبقين على الجدول مع جلب كل الصفوف في طلب واحد
    const allDataParams: PaginationParams = {
      ...this.paginationParams,
      pageNumber: 1,
      pageSize: CustomValidators.defaultLengths.INT_MAX,
    };

    this.isExporting = true;
    this.applicationInboxRequestService
      .getLocationRequests(this.locationId, allDataParams, this.buildFilter())
      .subscribe({
        next: (result) => {
          this.isExporting = false;
          const fullList = result.list ?? [];
          if (!fullList.length) {
            this.alertService.showErrorMessage({ messages: ['COMMON.NO_DATA'] });
            return;
          }

          const isRTL = this.languageService.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;
          const rows = fullList.map((request) => this.mapRequestToExcelRow(request));

          const ws = XLSX.utils.json_to_sheet(rows);
          const wb: XLSX.WorkBook = XLSX.utils.book_new();
          wb.Workbook = { Views: [{ RTL: isRTL }] };
          XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
          XLSX.writeFile(wb, fileName);
        },
        error: () => {
          this.isExporting = false;
          this.alertService.showErrorMessage({ messages: ['COMMON.ERROR'] });
        },
      });
  }

  /** صف واحد في ملف الاكسل - بنفس أعمدة الجدول */
  private mapRequestToExcelRow(request: LocationRequestModel): { [key: string]: any } {
    const label = (key: string) => this.translateService.instant('LOCATION_DETAILS.' + key);

    return {
      [label('REQUEST_NUMBER')]: request.applicationNumber ?? '',
      [label('SUBMISSION_DATE')]: this.formatDateTime(request.creationDate),
      [label('EVENT_NAME')]: this.translate(request, 'name') ?? '',
      [label('EVENT_DATE_FROM')]: this.formatDateTime(request.issueDateGregorian),
      [label('EVENT_DATE_TO')]: this.formatDateTime(request.dueDateGregorian),
      [label('APPLICANT_ENTITY')]: this.translate(request, 'entity') ?? '',
      [label('REQUEST_TYPE')]: this.translate(request, 'serviceName') ?? '',
      [label('REQUEST_STATUS')]: this.translate(request, 'statusName') ?? '',
    };
  }

  /** التوقيت يرد من الباك اند بصيغة HH:mm:ss - نعرض الساعة و الدقيقة فقط */
  formatAppointment(value: string | null | undefined): string {
    if (!value) return '';

    const [hours, minutes] = value.split(':');
    if (!hours || !minutes) return value;

    return `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
  }

  private formatDateTime(value: string | null): string {
    if (!value) return '';

    const date = new Date(value);
    if (isNaN(date.getTime())) return '';

    const pad = (part: number) => part.toString().padStart(2, '0');
    return (
      `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ` +
      `${pad(date.getHours())}:${pad(date.getMinutes())}`
    );
  }

  close(): void {
    this.dialogRef.close();
  }
}
