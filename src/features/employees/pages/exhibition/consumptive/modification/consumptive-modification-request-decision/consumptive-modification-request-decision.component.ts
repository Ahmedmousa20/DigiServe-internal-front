import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import {
  requestInfo,
  RequestInfoComponent,
} from '@/features/employees/pages/meeting/shared-meeting-component/request-info/request-info.component';
import { Consumptive } from '@/models/features/exhibition/consumptive/consumptive';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { AlertService } from '@/services/shared/alert.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { formatDateToISO } from '@/utils/general-helper';
import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { FileUploadComponent, FileUploadItem } from '../../../../../../../shared/file-upload';
import { EditEventDateComponent } from '../../../introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { ConsumptiveModification } from '@/models/features/exhibition/consumptive-modification/consumptive-modification';
import { ConsumptiveModificationService } from '@/services/features/exhibition/consumptive/consumptive-modification/consumptive-modification-service';
import { DecisionLogTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { PillPaymentTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { DatePipe, CommonModule, DecimalPipe } from '@angular/common';
import { TranslatePipe, TranslateModule } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { ExhibitionModificationDecisionAndAgreementComponent } from '../../../shared/order-data-shared/exhibition-modification-decision-and-agreement/exhibition-modification-decision-and-agreement.component';
import { LatestRequestDecisionsComponent } from '../../../shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { EditDateModalComponent } from '../../consumptive-preview/modals/edit-date-modal/edit-date-modal.component';
import { ConsumptivePreviewDateComponent } from '../../consumptive-preview/consumptive-preview-sections/consumptive-preview-date/consumptive-preview-date.component';
import { EditNameModalComponent } from '../../../commercial/commercial-preview/modals/edit-name-modal/edit-name-modal.component';
import { ModificationMainRequestDetailsComponent } from '@/features/employees/pages/forum/modification/modification-shared-sections/modification-main-request-details/modification-main-request-details.component';
import { SystemSetting } from '@/models/features/setting/SystemSetting/system-setting';

@Component({
  selector: 'app-consumptive-modification-request-decision',
  imports: [
    PageBreadcrumbComponent,
    AccordionModule,
    TableModule,
    SelectModule,
    TabsModule,
    DatePickerModule,
    InputTextModule,
    DatePipe,
    TranslatePipe,
    TranslateModule,
    DatePipe,
    CommonModule,
    DecimalPipe,
    SharedDecisionSectionComponent,
    FileUploadComponent,
    RequestInfoComponent,
    ExhibitionModificationDecisionAndAgreementComponent,
    LatestRequestDecisionsComponent,
    SharedDecisionSectionComponent,
    PillPaymentTabComponent,
    DecisionLogTabComponent,
    AttachmentOneFilePreviewComponent,
    ConsumptivePreviewDateComponent,
    ModificationMainRequestDetailsComponent,
  ],
  templateUrl: './consumptive-modification-request-decision.component.html',
  styleUrl: './consumptive-modification-request-decision.component.scss',
})
export class ConsumptiveModificationRequestDecisionComponent {
  tabValue: string = '0';
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  //#region injects
  dialog = inject(MatDialog);
  languageService = inject(LanguageService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  service = inject(ConsumptiveModificationService);
  alertService = inject(AlertService);
  permissionService = inject(InboxPermissionService);
  cookieService = inject(CookieService);
  items: MenuItem[] | undefined;
  //#endregion

  //#region variables
  attendance: any[] = [];
  // private route = inject(ActivatedRoute);

  workplanFiles: any[] = [];
  generalEventPlanFiles: any[] = [];
  eventLocationBookingFiles: any[] = [];
  businessPlanFiles: FileUploadItem[] = [];
  bokkEventLocationFiles: FileUploadItem[] = [];

  consumptive!: Consumptive;
  Cmodification!: ConsumptiveModification;
  consumptiveSettings: SystemSetting[] = [];
  userProfile: any;
  //#endregion

  ngOnInit() {
    const resolvedData = this.route.snapshot.data['data'];
    this.Cmodification = resolvedData?.modificationData;
    this.consumptiveSettings = resolvedData?.consumptiveSettings ?? [];
    this.consumptive = this.Cmodification?.consumptive;
    this.userProfile = this.consumptive?.creationUser;
    console.log('Cmodification', this.Cmodification);
    console.log('consumptive', this.consumptive);

    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
  }
  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.Cmodification.inbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  openEditNameModal(): void {
    const arName = this.Cmodification?.nameAr ?? '';
    const enName = this.Cmodification?.nameEn ?? '';
    const shortName = this.Cmodification?.shortName ?? '';
    const dialogRef = this.dialog.open(EditNameModalComponent as any, {
      ...this.dialogSize,
      data: { arName, enName, shortName },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onEventNameUpdated(result?.arName, result?.enName, result?.shortName);
    });
  }

  onEventNameUpdated(arName: string, enName: string, shortName: string) {
    this.Cmodification.nameAr = arName;
    this.Cmodification.nameEn = enName;
    this.Cmodification.shortName = shortName;
    const payload = {
      nameAr: arName,
      nameEn: enName,
      shortName: shortName,
    };
    this.service.updateName(this.Cmodification?.requestNumber, payload).subscribe({
      next: (res) => {
        this.afterSave();
      },
    });
  }
  changeDateDialog(): void {
    const dialogRef = this.dialog.open(EditDateModalComponent as any, {
      ...this.dialogSize,
      data: {
        ...this.Cmodification?.consumptiveDate,
        consumptiveSettings: this.consumptiveSettings,
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result || !this.Cmodification) return;

      const consumptiveDate = this.Cmodification.consumptiveDate;
      consumptiveDate.isEventHeldOnSeparateDays = result.isEventHeldOnSeparateDays;
      consumptiveDate.timeFrom = result.timeFrom;
      consumptiveDate.timeTo = result.timeTo;
      consumptiveDate.totalDays = result.totalDays;

      if (result.isEventHeldOnSeparateDays) {
        consumptiveDate.consumptiveDates = result.consumptiveDates ?? [];
        consumptiveDate.issueDateGregorian = null as any;
        consumptiveDate.issueDateHijri = null as any;
        consumptiveDate.dueDateGregorian = null as any;
        consumptiveDate.dueDateHijri = null as any;
      } else {
        consumptiveDate.issueDateGregorian = result.issueDateGregorian;
        consumptiveDate.issueDateHijri = result.issueDateHijri;
        consumptiveDate.dueDateGregorian = result.dueDateGregorian;
        consumptiveDate.dueDateHijri = result.dueDateHijri;
        consumptiveDate.consumptiveDates = [];
      }

      const payload = {
        timeTo: consumptiveDate.timeTo,
        isEventHeldOnSeparateDays: consumptiveDate.isEventHeldOnSeparateDays,
        totalDays: consumptiveDate.totalDays,
        timeFrom: consumptiveDate.timeFrom,
        issueDateGregorian: consumptiveDate.issueDateGregorian,
        issueDateHijri: consumptiveDate.issueDateHijri,
        dueDateGregorian: consumptiveDate.dueDateGregorian,
        dueDateHijri: consumptiveDate.dueDateHijri,
        consumptiveDates: consumptiveDate.consumptiveDates,
      };

      this.service.updateDate(this.Cmodification?.requestNumber, payload).subscribe({
        next: (res) => {
          this.afterSave();
        },
      });
    });
  }

  // openEditDateModal(): void {
  //   const dialogRef = this.dialog.open(EditEventDateComponent as any, {
  //     ...this.dialogSize,
  //     data: this.Cmodification?.consumptiveDate,
  //   });
  //   dialogRef.afterClosed().subscribe((result) => {
  //     if (!result) return;
  //     this.onDateUpdated(
  //       result?.timeTo,
  //       result?.timeFrom,
  //       result?.issueDateGregorian,
  //       result?.issueDateHijri,
  //       result?.dueDateGregorian,
  //       result?.dueDateHijri
  //     );
  //   });
  // }

  onDateUpdated(
    timeTo: any,
    timeFrom: any,
    issueDateGregorian: any,
    issueDateHijri: any,
    dueDateGregorian: any,
    dueDateHijri: any
  ) {
    this.Cmodification.consumptiveDate.timeTo = timeTo;
    this.Cmodification.consumptiveDate.timeFrom = timeFrom;
    this.Cmodification.consumptiveDate.issueDateGregorian = issueDateGregorian;
    this.Cmodification.consumptiveDate.issueDateHijri = issueDateHijri;
    this.Cmodification.consumptiveDate.dueDateGregorian = dueDateGregorian;
    this.Cmodification.consumptiveDate.dueDateHijri = dueDateHijri;
    const payload = {
      timeTo: timeTo,
      timeFrom: timeFrom,
      issueDateGregorian: formatDateToISO(issueDateGregorian),
      issueDateHijri: issueDateHijri,
      dueDateGregorian: formatDateToISO(dueDateGregorian),
      dueDateHijri: dueDateHijri,
    };
    this.service.updateDate(this.Cmodification?.requestNumber, payload).subscribe({
      next: (res) => {
        this.afterSave();
      },
    });
  }

  private afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }

  private readonly locationDetailsDialog = inject(LocationDetailsDialogService);

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.languageService.getArAndEnProperty(item, baseProperty);
  }

  /** تفاصيل المقر من تصنيف الموقع - الموقع بعد التعديل */
  canOpenPlaceLocationDetails(): boolean {
    return !!(this.Cmodification as any)?.locationId;
  }

  openPlaceLocationDetails(): void {
    this.locationDetailsDialog.open((this.Cmodification as any)?.locationId);
  }

  /** تفاصيل المقر من ملخص الطلب الأصلي - فقط للمواقع الدائمة */
  canOpenBaseLocationDetails(): boolean {
    return (
      !!(this.consumptive as any)?.isLocationCategoryPermenant && !!(this.consumptive as any)?.locationId
    );
  }

  openBaseLocationDetails(): void {
    if (!this.canOpenBaseLocationDetails()) return;
    this.locationDetailsDialog.open((this.consumptive as any)?.locationId);
  }
  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  get requestInfo(): requestInfo {
    return {
      appNumber: this.Cmodification?.inbox?.applicationNumber ?? '—',
      serviceNameAr: this.Cmodification?.inbox?.serviceNameAr ?? '—',
      serviceNameEn: this.Cmodification?.inbox?.serviceNameEn ?? '—',
      userFullNameAr: this.userProfile?.fullNameAr ?? '—',
      userFullNameEn: this.userProfile?.fullNameEn ?? '—',
      statusNameAr: this.Cmodification?.statusNameAr ?? '—',
      statusNameEn: this.Cmodification?.statusNameEn ?? '—',
      inboxCreationDate: this.Cmodification?.inbox.creationDate ?? '—',
      employeeNameAr: this.Cmodification?.inbox.employeeNameAr ?? '_',
      employeeNameEn: this.Cmodification?.inbox.employeeNameEn ?? '_',
      fkCompanyId: this.Cmodification?.inbox?.fkCompanyId,
      entityTypeId: this.Cmodification?.inbox?.entityTypeId,
      entityAr: this.Cmodification?.entityNameAr,
      entityEn: this.Cmodification?.entityNameEn,
      managerLicenceNameAr: this.Cmodification?.inbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.Cmodification?.inbox?.managerLicenceNameEn,
      generalManagerNameAr: this.Cmodification?.inbox?.generalManagerNameAr,
      generalManagerNameEn: this.Cmodification?.inbox?.generalManagerNameEn,
      statusId: this.Cmodification?.inbox?.fkStatusId,
      fkLinkedAccountId: this.Cmodification?.inbox?.fkLinkedAccountId,
      serviceId: this.Cmodification?.inbox?.fkServiceId,
      requestNumber: this.Cmodification?.inbox?.requestNumber,
      licenseDocId: this.Cmodification?.inbox?.licenseDocId,
      licenseDocIdEn: this.Cmodification?.inbox?.licenseDocIdEn,
    };
  }

  navigateToParent() {
    this.router.navigate(['/consumptive-request-decision', this.consumptive.requestNumber]);
  }
}
