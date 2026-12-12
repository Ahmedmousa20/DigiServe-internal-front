import { Component, inject, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { UserDeatilsModalComponent } from '../user-deatils-modal/user-deatils-modal.component';
import { CommonModule, DatePipe } from '@angular/common';
import { userProfile } from '@/models/features/Login/Profile';
import { UserDetailsModalComponent } from '../../../exhibition/awareness/modals/user-details-modal/user-details-modal.component';
import { Informative } from '@/models/features/exhibition/informative/informative';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { TranslatePipe } from '@ngx-translate/core';
import { APPLICATION_STATUS_ENUM } from '@/enums/application_status_enum';
import { resolveStatusStyle } from '@/utils/general-helper';
import { CookieService } from '@/services/shared/cookie.service';
import { ROLES_ENUM } from '@/enums/roles-enum';
import { Router } from '@angular/router';
import { ENTITY_TYPES_ENUM } from '@/enums/entity-types-enum';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { FileDownloadResponse } from '../../../../../../shared/file-upload';
import { Observable, map } from 'rxjs';
import { UrlService } from '@/services/url.service';
import { HttpClient } from '@angular/common/http';
import { STATUS_ENUM } from '@/enums/status-enum';
// import { UserDetailsModalComponent } from '../user-details-modal/user-details-modal.component';
export interface requestInfo {
  appNumber: string;
  serviceNameAr: string;
  serviceNameEn: string;
  userFullNameEn: string;
  userFullNameAr: string;
  statusNameEn: string;
  statusNameAr: string;
  employeeNameEn: string;
  employeeNameAr: string;
  inboxCreationDate: string;
  fkCompanyId: number;
  entityTypeId: number;
  statusId: number;
  entityAr: string;
  entityEn: string;
  managerLicenceNameAr: string;
  managerLicenceNameEn: string;
  generalManagerNameAr: string;
  generalManagerNameEn: string;
  fkLinkedAccountId: number;
  serviceId: number;
  requestNumber: string;
  licenseDocId: string | null | undefined;
  licenseDocIdEn: string | null | undefined;
  fkStatusId?: number | null | undefined;
}

export interface ApplicationInboxValidationValuesModel {
  isNotAppliedBefore: boolean;
  isPendingCancellationOrModificationsRequests: boolean;
  isLicensingIssuedWithValidEnddate: boolean;
  pendingCancellationOrModificationsRequestNumbers: string;
  licenseIssuedRequestNumbers: string;
}
@Component({
  selector: 'app-request-info',
  imports: [CommonModule, TranslatePipe, CommonModule],
  templateUrl: './request-info.component.html',
  styleUrl: './request-info.component.scss',
})
export class RequestInfoComponent implements OnInit {
  dialogSize = {
    width: '100%',
    maxWidth: '1024px',
  };
  // @Input() requestInfo!: Informative;
  dialog = inject(MatDialog);
  @Input() requestInfo!: requestInfo;
  @Input() userProfile!: userProfile;
  @Input() eventManager!: any;
  langServic = inject(LanguageService);
  cookieService = inject(CookieService);
  router = inject(Router);
  roles: any = [];
  APPLICATION_STATUS_ENUM = APPLICATION_STATUS_ENUM;
  inboxRequestService = inject(ApplicationInboxRequestService);
  statusEnum = STATUS_ENUM;
  inboxAlertValues?: ApplicationInboxValidationValuesModel;
  licenseDocId?: string | null | undefined;
  isLoadingInboxAlertValues = false;
  navigateToAccountDetails(): void {
    debugger;
    const linkedAccountId = this.requestInfo.fkLinkedAccountId;
    const entityTypeId = this.requestInfo.entityTypeId;

    switch (entityTypeId) {
      // =============================
      // COMPANY (1,2,3)
      // =============================
      case ENTITY_TYPES_ENUM.AUCTION_COMPANY:
      case ENTITY_TYPES_ENUM.PRIVATE_SECTOR_COMPANY:
      case ENTITY_TYPES_ENUM.EXHIBITION_AND_CONVENTION_COMPANY:
        this.router.navigate(['/company-details', linkedAccountId]);
        break;

      // =============================
      // CAPABILITIES HEADQUARTER (4)
      // =============================
      case ENTITY_TYPES_ENUM.CAPABILITIES_HEAD_QUARTER:
        this.router.navigate(['/host-venues-details', linkedAccountId]);
        break;

      // =============================
      // SPEAKER (10)
      // =============================
      case ENTITY_TYPES_ENUM.SPEAKER:
        this.router.navigate(['/speaker-details', linkedAccountId]);
        break;

      // =============================
      // GOVERNMENTAL (11)
      // =============================
      case ENTITY_TYPES_ENUM.GOVERNMENT_ORGANIZATION:
        this.router.navigate(['/governmental-details', linkedAccountId]);
        break;

      // =============================
      // PROFESSIONAL SCIENTIFIC ACCOUNT (12)
      // =============================
      case ENTITY_TYPES_ENUM.PROFFESSIONAL_SCIENTIFIC_ACCOUNT:
        this.router.navigate(['/professional-scientific-details', linkedAccountId]);
        break;

      // =============================
      // CHARITABLE ORGANIZATION (13)
      // =============================
      case ENTITY_TYPES_ENUM.CHARITABLE_ORGANIZATION:
        this.router.navigate(['/charitable-organization-details', linkedAccountId]);
        break;

      // =============================
      // TRAINING CENTER (14)
      // =============================
      case ENTITY_TYPES_ENUM.TRAINING_CENTER:
        this.router.navigate(['/training-center-details', linkedAccountId]);
        break;
    }
  }

  previewLicense() {
    const attachmentId = this.licenseDocId;
    if (attachmentId) {
      this.downloadSingle(attachmentId).subscribe((response: any) => {
        if (response && response.fileBytes) {
          const blob = this.base64ToBlob(response.fileBytes, response.contentType);
          const url = URL.createObjectURL(blob);
          window.open(url, '_blank');
        }
      });
    }
  }
  setLicenseDocLanguage(lang: string) {
    const isArabic = lang === LANGUAGE_ENUM.ARABIC;
    this.licenseDocId = isArabic
      ? this.requestInfo?.licenseDocId
      : this.requestInfo?.licenseDocIdEn;
  }

  base64ToBlob(base64: string, mimeType: string): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }
  downloadSingle(attachmentId: string): Observable<FileDownloadResponse> {
    return this.downloadMultiple([attachmentId]).pipe(map((files) => files[0]));
  }
  private http = inject(HttpClient);
  private urlService = inject(UrlService);
  downloadMultiple(attachmentIds: string[]): Observable<FileDownloadResponse[]> {
    return this.http.post<FileDownloadResponse[]>(
      this.urlService.URLS.FILE_DOWNLOAD,
      attachmentIds,
      {
        withCredentials: true,
      }
    );
  }
  getCurrentLanguage() {
    return this.langServic.getCurrentLanguage();
  }

  getStatusName(): string {
    if (!this.requestInfo) return '—';
    return this.isEnglish()
      ? this.requestInfo.statusNameEn || '—'
      : this.requestInfo.statusNameAr || '—';
  }

  getFullName(): string {
    if (!this.requestInfo) return '—';
    return this.isEnglish()
      ? this.requestInfo.userFullNameEn || '—'
      : this.requestInfo.userFullNameAr || '—';
  }

  getEntityName(): string {
    if (!this.requestInfo) return '—';
    return this.isEnglish() ? this.requestInfo.entityEn || '—' : this.requestInfo.entityAr || '—';
  }

  getEmployeeName(): string {
    if (!this.requestInfo) return '—';
    return this.isEnglish()
      ? this.requestInfo.employeeNameEn || '—'
      : this.requestInfo.employeeNameAr || '—';
  }

  getManagerName(): string {
    if (!this.requestInfo) return '—';
    return this.isEnglish()
      ? this.requestInfo.managerLicenceNameEn || '—'
      : this.requestInfo.managerLicenceNameAr || '—';
  }

  getGeneralManagerName(): string {
    if (!this.requestInfo) return '—';
    return this.isEnglish()
      ? this.requestInfo.generalManagerNameEn || '—'
      : this.requestInfo.generalManagerNameAr || '—';
  }

  isEnglish(): boolean {
    return this.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH;
  }

  ngOnInit() {
    this.roles = this.cookieService.getUserRole() ?? [];
    this.loadInboxAlertValues();
    this.setLicenseDocLanguage(this.langServic.getCurrentLanguage());
    this.langServic.languageChanged$.subscribe((lang) => {
      this.setLicenseDocLanguage(lang);
    });
  }

  underProcessingStatuses: number[] = [
    this.APPLICATION_STATUS_ENUM.UnderProcessing,
    this.APPLICATION_STATUS_ENUM.PendingRequestSelection,
    this.APPLICATION_STATUS_ENUM.AwaitingResponsibleDecision,
    this.APPLICATION_STATUS_ENUM.AwaitingManagerDecision,
    this.APPLICATION_STATUS_ENUM.AwaitingGeneralManagerDecision,
    this.APPLICATION_STATUS_ENUM.ReturnedAfterCompletingRequirements,
    this.APPLICATION_STATUS_ENUM.AwaitingModification,
    this.APPLICATION_STATUS_ENUM.ReturnedAfterModification,
  ];

  getStatusStyle(statusId?: number) {
    return resolveStatusStyle(
      statusId ?? 0,
      this.APPLICATION_STATUS_ENUM,
      this.underProcessingStatuses
    );
  }

  canPreviewLicense(): boolean {
    if (!this.requestInfo) return false;
    const statusId = this.requestInfo.fkStatusId || this.requestInfo.statusId;
    return (
      statusId == this.statusEnum.LICENSE_ISSUED ||
      statusId == this.statusEnum.PENDING_CIVIL_DEFENSE_LICENSE ||
      statusId == this.statusEnum.AWAITING_FOR_PREVIEW_CIVIL_DEFENSE ||
      statusId == this.statusEnum.RETURNED_TO_THE_ORGANIZER_TO_CORRECT_THE_CIVIL_DEFENSE_REQUIREMENTS
    );
  }

  showGeneralManager() {
    return this.roles.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING);
  }
  showManager() {
    return (
      this.roles.includes(ROLES_ENUM.GENERAL_DIRECTOR_OF_LICENSING) ||
      this.roles.includes(ROLES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT)
    );
  }

  loadInboxAlertValues(): void {
    debugger;
    if (!this.requestInfo?.requestNumber || !this.requestInfo?.serviceId) return;

    this.isLoadingInboxAlertValues = true;

    this.inboxRequestService
      .getInboxAlertValues(this.requestInfo.requestNumber, this.requestInfo.serviceId)
      .subscribe({
        next: (res) => {
          this.inboxAlertValues = res;
          this.isLoadingInboxAlertValues = false;
        },
        error: (err) => {
          console.error('Inbox alert values error', err);
          this.isLoadingInboxAlertValues = false;
        },
      });
  }
}
