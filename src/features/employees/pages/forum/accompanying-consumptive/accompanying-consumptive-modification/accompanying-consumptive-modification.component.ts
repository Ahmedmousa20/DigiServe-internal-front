import { CommercialModification } from '@/models/features/exhibition/commercial-modification/commercial-modifiction';
import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CommercialModificationService } from '@/services/features/exhibition/commecial-modification/commercial-modification-service';
import { AlertService } from '@/services/shared/alert.service';
import { CookieService } from '@/services/shared/cookie.service';
import { LanguageService } from '@/services/shared/language.service';
import { formatDateToISO } from '@/utils/general-helper';
import { Component, inject, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { FileUploadComponent, FileUploadItem } from '../../../../../../shared/file-upload';
import { EditEventDateComponent } from '../../../exhibition/introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { EditNameModalComponent } from '../../../meeting/shared-meeting-component/edit-name-modal/edit-name-modal.component';
import {
  requestInfo,
  RequestInfoComponent,
} from '../../../meeting/shared-meeting-component/request-info/request-info.component';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { DatePipe, CommonModule, DecimalPipe } from '@angular/common';
import { TranslatePipe, TranslateModule, TranslateService } from '@ngx-translate/core';
import { AccordionModule } from 'primeng/accordion';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { AttachmentOneFilePreviewComponent } from '../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { DateComponent } from '../../../exhibition/shared/order-data-shared/date/date.component';
import { ExhibitionModificationDecisionAndAgreementComponent } from '../../../exhibition/shared/order-data-shared/exhibition-modification-decision-and-agreement/exhibition-modification-decision-and-agreement.component';
import { DecisionLogTabComponent } from '../../../meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { PillPaymentTabComponent } from '../../../meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { AccompanyingCommercial } from '@/models/features/summit/accompanying-commercial/accompanying-commercial';
import { AccompanyingCommercialModification } from '@/models/features/summit/accompanying-commercial/accompanying-commercial-modification';
import { LatestRequestDecisionsComponent } from '../../../exhibition/shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { SummitModificationEventNameComponent } from '../../modification/modification-shared-sections/summit-modification-event-name/summit-modification-event-name.component';
import { ModificationMainRequestDetailsComponent } from '../../modification/modification-shared-sections/modification-main-request-details/modification-main-request-details.component';
import { ModificationReasonComponent } from '../../modification/modification-shared-sections/modification-reason/modification-reason.component';
import { ModificationLocationComponent } from '../../modification/modification-shared-sections/modification-location/modification-location.component';
import { AccompanyingCommercialModificationService } from '@/services/features/summit/accompanying-commercial/accompanying-commercial-modification-service';
import { AccompanyingConsumptive } from '@/models/features/summit/accompanying-consumptive/accompanying-consumptive';
import { AccompanyingConsumptiveModification } from '@/models/features/summit/accompanying-consumptive/accompanying-consumptive-modification';
import { AccompanyingConsumptiveModificationService } from '@/services/features/summit/accompanying-consumptive/accompanying-consumptive-modification-service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-accompanying-consumptive-modification',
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
    CommonModule,
    DecimalPipe,
    SharedDecisionSectionComponent,
    FileUploadComponent,
    RequestInfoComponent,
    DateComponent,
    ExhibitionModificationDecisionAndAgreementComponent,
    LatestRequestDecisionsComponent,
    SharedDecisionSectionComponent,
    PillPaymentTabComponent,
    DecisionLogTabComponent,
    AttachmentOneFilePreviewComponent,
    SummitModificationEventNameComponent,
    ModificationMainRequestDetailsComponent,
    ModificationReasonComponent,
    ModificationLocationComponent,
  ],
  templateUrl: './accompanying-consumptive-modification.component.html',
  styleUrl: './accompanying-consumptive-modification.component.scss',
})
export class AccompanyingConsumptiveModificationComponent {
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
  service = inject(AccompanyingConsumptiveModificationService);
  alertService = inject(AlertService);
  permissionService = inject(InboxPermissionService);
  cookieService = inject(CookieService);
  translateService = inject(TranslateService);
  private destroy$ = new Subject<void>();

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

  accompanyingConsumptive!: AccompanyingConsumptive;
  modification!: AccompanyingConsumptiveModification;
  userProfile: any;
  //#endregion

  // the API returns the modified place as summitModificationPlace, older responses used summitPlace
  get modificationPlace(): any {
    const modification = this.modification as any;
    return modification?.summitModificationPlace ?? modification?.summitPlace;
  }

  ngOnInit() {
    this.modification = this.route.snapshot.data['data'];
    this.accompanyingConsumptive = this.modification?.summitDetails;
    this.userProfile = this.accompanyingConsumptive?.creationUser;
    console.log('Cmodification', this.modification);
    console.log('Consumptive', this.accompanyingConsumptive);

    this.initBreadcrumb();
    this.translateService.onLangChange.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.initBreadcrumb();
    });
  }

  private initBreadcrumb() {
    this.items = [
      { label: this.translateService.instant('REQUEST_DEATAILS.REQUEST_DETAILS_TITLE') },
    ];
  }
  canDecide(): boolean {
    return this.permissionService.canDecide(
      this.modification.inbox,
      this.cookieService.getUserRole() ?? []
    );
  }

  openEditNameModal(): void {
    const nameAr = this.modification?.nameAr ?? '';
    const nameEn = this.modification?.nameEn ?? '';
    const shortName = this.modification?.shortName ?? '';
    const dialogRef = this.dialog.open(EditNameModalComponent as any, {
      ...this.dialogSize,
      data: { nameAr, nameEn, shortName },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onEventNameUpdated(result?.nameAr, result?.nameEn, result?.shortName);
    });
  }

  onEventNameUpdated(nameAr: string, nameEn: string, shortName: string) {
    this.modification.nameAr = nameAr;
    this.modification.nameEn = nameEn;
    this.modification.shortName = shortName;
    const payload = {
      nameAr: nameAr,
      nameEn: nameEn,
      shortName: shortName,
    };
    this.service.updateName(this.modification?.requestNumber, payload).subscribe({
      next: (res) => {
        this.afterSave();
      },
    });
  }

  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { ...this.modification?.summitDate, serviceTypeId: SERVICE_TYPE_ENUM.ACCOMPANYING_CONSUMPTIVE },
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.onDateUpdated(
        result?.timeTo,
        result?.timeFrom,
        result?.issueDateGregorian,
        result?.issueDateHijri,
        result?.dueDateGregorian,
        result?.dueDateHijri
      );
    });
  }

  onDateUpdated(
    timeTo: any,
    timeFrom: any,
    issueDateGregorian: any,
    issueDateHijri: any,
    dueDateGregorian: any,
    dueDateHijri: any
  ) {
    this.modification.summitDate.timeTo = timeTo;
    this.modification.summitDate.timeFrom = timeFrom;
    this.modification.summitDate.issueDateGregorian = issueDateGregorian;
    this.modification.summitDate.issueDateHijri = issueDateHijri;
    this.modification.summitDate.dueDateGregorian = dueDateGregorian;
    this.modification.summitDate.dueDateHijri = dueDateHijri;
    const payload = {
      timeTo: timeTo,
      timeFrom: timeFrom,
      issueDateGregorian: formatDateToISO(issueDateGregorian),
      issueDateHijri: issueDateHijri,
      dueDateGregorian: formatDateToISO(dueDateGregorian),
      dueDateHijri: dueDateHijri,
    };
    this.service.updateDate(this.modification?.requestNumber, payload).subscribe({
      next: (res) => {
        this.afterSave();
      },
    });
  }

  private afterSave() {
    const successObject = { messages: ['COMMON.SAVED_SUCCESSFULLY'] };
    this.alertService.showSuccessMessage(successObject);
  }

  getArAndEnProprety(item: any, baseProperty: string) {
    return this.languageService.getArAndEnProperty(item, baseProperty);
  }
  getPropretyArAndEnDynamic(item: any, baseProperty: string) {
    return this.languageService.getPropretyArAndEnDynamic(item, baseProperty);
  }

  get requestInfo(): requestInfo {
    return {
      appNumber: this.modification?.inbox?.applicationNumber ?? '—',
      serviceNameAr: this.modification?.inbox?.serviceNameAr ?? '—',
      serviceNameEn: this.modification?.inbox?.serviceNameEn ?? '—',
      userFullNameAr: this.userProfile?.fullNameAr ?? '—',
      userFullNameEn: this.userProfile?.fullNameEn ?? '—',
      statusNameAr: this.modification?.statusNameAr ?? '—',
      statusNameEn: this.modification?.statusNameEn ?? '—',
      inboxCreationDate: this.modification?.inbox.creationDate ?? '—',
      employeeNameAr: this.modification?.inbox.employeeNameAr ?? '_',
      employeeNameEn: this.modification?.inbox.employeeNameEn ?? '_',
      fkCompanyId: this.modification?.inbox?.fkCompanyId,
      entityTypeId: this.modification?.inbox?.entityTypeId,
      entityAr: this.modification?.summitDetails?.entityNameAr ?? '_',
      entityEn: this.modification?.summitDetails?.entityNameEn ?? '_',
      managerLicenceNameAr: this.modification?.inbox?.managerLicenceNameAr,
      managerLicenceNameEn: this.modification?.inbox?.managerLicenceNameEn,
      generalManagerNameAr: this.modification?.inbox?.generalManagerNameAr,
      generalManagerNameEn: this.modification?.inbox?.generalManagerNameEn,
      statusId: this.modification?.inbox?.fkStatusId,
      fkStatusId: this.modification?.inbox?.fkStatusId,
      fkLinkedAccountId: this.modification?.inbox?.fkLinkedAccountId,
      serviceId: this.modification?.inbox?.fkServiceId,
      requestNumber: this.modification?.inbox?.requestNumber,
      licenseDocId: this.modification?.inbox?.licenseDocId,
      licenseDocIdEn: this.modification?.inbox?.licenseDocIdEn,
    };
  }

  navigateToParent() {
    this.router.navigate([
      '/accompanying-consumptive-request-decision',
      this.accompanyingConsumptive.requestNumber,
    ]);
  }
}
