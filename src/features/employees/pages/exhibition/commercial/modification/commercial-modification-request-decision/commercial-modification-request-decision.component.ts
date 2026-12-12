import { Component, inject, ViewChild } from '@angular/core';
import { LocationDetailsDialogService } from '@/services/shared/location-details-dialog.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MenuItem } from 'primeng/api';
import { AccordionModule } from 'primeng/accordion';
import { PageBreadcrumbComponent } from '@/components/page-breadcrumb/page-breadcrumb.component';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';
import { TranslateModule } from '@ngx-translate/core';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { Textarea } from 'primeng/textarea';
import { InformativeModification } from '@/models/features/exhibition/informative-modification/informative-modifiction';
import { Informative } from '@/models/features/exhibition/informative/informative';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LanguageService } from '@/services/shared/language.service';
import { convertDate, formatDateToISO } from '@/utils/general-helper';
import { ReasonModificationModel } from '@/models/features/exhibition/informative-modification/reason-modification-model';
import { userProfile } from '@/models/features/Login/Profile';
import { InformativeDateModel } from '@/models/features/exhibition/informative-modification/informative-date-model';
import { InformativePlaceModel } from '@/models/features/exhibition/informative-modification/informative-place-model';
import { SharedDecisionSectionComponent } from '@/features/employees/shared/shared-decision-section';
import { FileUploadComponent, FileUploadItem } from '../../../../../../../shared/file-upload';
import { EditDateModalComponent } from '../../commercial-preview/modals/edit-date-modal/edit-date-modal.component';
import { EditNameModalComponent } from '../../commercial-preview/modals/edit-name-modal/edit-name-modal.component';
import { UserDetailsModalComponent } from '../../../awareness/modals/user-details-modal/user-details-modal.component';
import { EditRequestNotesModalComponent } from '@/features/employees/pages/meeting/workshop/workshop-modification/modals/edit-request-notes-modal/edit-request-notes-modal.component';
import { Commercial } from '@/models/features/exhibition/commercial/commercial';
import { CommercialModification } from '@/models/features/exhibition/commercial-modification/commercial-modifiction';
import {
  requestInfo,
  RequestInfoComponent,
} from '@/features/employees/pages/meeting/shared-meeting-component/request-info/request-info.component';
import { CommercialModificationService } from '@/services/features/exhibition/commecial-modification/commercial-modification-service';
import { AlertService } from '@/services/shared/alert.service';
import { InboxPermissionService } from '@/services/features/application-inbox-request/inbox-permission.service';
import { CookieService } from '@/services/shared/cookie.service';
import { DateComponent } from '../../../shared/order-data-shared/date/date.component';
import { EditEventDateComponent } from '../../../introductory/introductory-preview/modals/edit-event-date/edit-event-date.component';
import { SERVICE_TYPE_ENUM } from '@/enums/service-type-enum';
import { ExhibitionModificationDecisionAndAgreementComponent } from '../../../shared/order-data-shared/exhibition-modification-decision-and-agreement/exhibition-modification-decision-and-agreement.component';
import { LatestRequestDecisionsComponent } from '../../../shared/request-shared/latest-request-decisions/latest-request-decisions.component';
import { PillPaymentTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/pill-payment-tab/pill-payment-tab.component';
import { DecisionLogComponent } from '../../../shared/request-shared/decision-log/decision-log.component';
import { DecisionLogTabComponent } from '@/features/employees/pages/meeting/shared-meeting-component/decision-log-tab/decision-log-tab.component';
import { AttachmentOneFilePreviewComponent } from '../../../../../../../shared/file-upload/attachment-one-file-preview/attachment-one-file-preview.component';
import { ModificationMainRequestDetailsComponent } from '@/features/employees/pages/forum/modification/modification-shared-sections/modification-main-request-details/modification-main-request-details.component';

@Component({
  selector: 'app-commercial-modification-request-decision',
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
    DateComponent,
    ExhibitionModificationDecisionAndAgreementComponent,
    LatestRequestDecisionsComponent,
    SharedDecisionSectionComponent,
    PillPaymentTabComponent,
    DecisionLogTabComponent,
    AttachmentOneFilePreviewComponent,
    ModificationMainRequestDetailsComponent,
  ],
  templateUrl: './commercial-modification-request-decision.component.html',
  styleUrl: './commercial-modification-request-decision.component.scss',
})
export class CommercialModificationRequestDecisionComponent {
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
  service = inject(CommercialModificationService);
  alertService = inject(AlertService);
  permissionService = inject(InboxPermissionService);
  cookieService = inject(CookieService);
  items: MenuItem[] | undefined;
  //#endregion

  //#region variables
  attendance: any[] = [];
  // private route = inject(ActivatedRoute);

  @ViewChild('businessPlanUploader') businessPlanUploader!: FileUploadComponent;
  @ViewChild('bokkEventLocationUploader') bokkEventLocationUploader!: FileUploadComponent;
  workplanFiles: any[] = [];
  generalEventPlanFiles: any[] = [];
  eventLocationBookingFiles: any[] = [];
  businessPlanFiles: FileUploadItem[] = [];
  bokkEventLocationFiles: FileUploadItem[] = [];

  commercial!: Commercial;
  Cmodification!: CommercialModification;
  userProfile: any;
  //#endregion

  ngOnInit() {
    this.Cmodification = this.route.snapshot.data['data'];
    this.commercial = this.Cmodification?.commercial;
    this.userProfile = this.commercial?.creationUser;
    console.log('Cmodification', this.Cmodification);
    console.log('commercial', this.commercial);

    this.items = [{ label: 'COMMON.REQUEST_DETAILS' }];
    this.attendance = [{}];
  }
  ngAfterViewInit() {
    if (this.Cmodification?.workplanDocId) {
      this.businessPlanUploader.loadExistingFiles([this.Cmodification?.workplanDocId]);
    }

    if (this.Cmodification?.bokkEventLocationDocId) {
      this.bokkEventLocationUploader.loadExistingFiles([this.Cmodification.bokkEventLocationDocId]);
    }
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

  openEditDateModal(): void {
    const dialogRef = this.dialog.open(EditEventDateComponent as any, {
      ...this.dialogSize,
      data: { ...this.Cmodification?.commercialDate, serviceTypeId: SERVICE_TYPE_ENUM.COMMERCIAL },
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
    this.Cmodification.commercialDate.timeTo = timeTo;
    this.Cmodification.commercialDate.timeFrom = timeFrom;
    this.Cmodification.commercialDate.issueDateGregorian = issueDateGregorian;
    this.Cmodification.commercialDate.issueDateHijri = issueDateHijri;
    this.Cmodification.commercialDate.dueDateGregorian = dueDateGregorian;
    this.Cmodification.commercialDate.dueDateHijri = dueDateHijri;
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
    this.router.navigate(['/commercial-request-decision', this.commercial.requestNumber]);
  }
}
