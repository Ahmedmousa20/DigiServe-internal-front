import { userProfile } from './../Login/Profile';
import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { ApplicationInboxInterceptor } from '@/model-interceptors/application-inbox-request/applicantInboxRequest.interceptor';
import { FactoryService } from '@/services/factory-service';
import { ApplicationInboxRequestService } from '@/services/features/application-inbox-request/applicantInboxRequest.service';
import { LanguageService } from '@/services/shared/language.service';
import { InterceptModel } from 'cast-response';
import { UserModel } from '../Login/user-model';

const { send, receive } = new ApplicationInboxInterceptor();

@InterceptModel({ send, receive })
export class ApplicationInboxRequest extends BaseCrudModel<
  ApplicationInboxRequest,
  ApplicationInboxRequestService
> {
  override $$__service_name__$$: string = 'ApplicantInboxRequestService';

  declare requestNumber: string;
  declare applicationNumber: string;
  declare serviceNameAr: string;
  declare serviceNameEn: string;

  declare statusNameAr: string;
  declare statusNameEn: string;
  declare nameAr: string;
  declare nameEn: string;
  declare processNameAr: string;
  declare processNameEn: string;

  declare shortName: string;
  declare creationDate: string | null;
  declare fkStatusId: number;
  declare fkServiceId: number | null;
  private languageService?: LanguageService;
  declare entityAr: string;
  declare entityEn: string;
  declare entityUnionNumber: string | null;
  declare hostPlaceAr: string | null;
  declare hostPlaceEn: string | null;
  declare locationNameAr: string | null;
  declare locationNameEn: string | null;
  declare applicantEmail: string | null;
  declare applicantPhone: string | null;
  declare timeProcessing: number;
  declare visible: boolean;
  declare applicantNameAr: string;
  declare applicantNameEn: string;
  declare route?: string;
  declare employeeUserId?: string | null;
  declare managerLicenceUserId?: string | null;
  declare generalManagerUserId?: string | null;
  declare managerLicenceNameAr: string;
  declare managerLicenceNameEn: string;
  declare generalManagerNameAr: string;
  declare generalManagerNameEn: string;
  declare employeeNameAr: string;
  declare employeeNameEn: string;
  declare licenseNumber: string;
  declare requestAssigneeName: string;
  declare requestAssigneeNameAr: string;
  declare fkCurrentAssigneeUserId?: string;
  declare currentAssigneeUser?: UserModel;
  declare fkCompanyId: number;
  declare entityTypeId: number;
  declare fkLinkedAccountId: number;
  declare issueDateGregorian: any;
  declare dueDateGregorian: any;
  declare cityNameAr: string;
  declare cityNameEn: string;
  declare regionNameAr: string;
  declare regionNameEn: string;
  declare lastUpdateDate: string | null;
  declare licenseDocId: string | null | undefined;
  declare licenseDocIdEn: string | null | undefined;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  statusName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.statusNameAr
      : this.statusNameEn;
  }

  /**
   * Days the request has spent since creation or since the applicant's last edit-and-resubmit
   * (externalReturnTimerStartDate resets on resubmission; falls back to creationDate).
   */

  getServiceName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.serviceNameAr
      : this.serviceNameEn;
  }

  entityName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.entityAr
      : this.entityEn;
  }

  applicantName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.applicantNameAr
      : this.applicantNameEn;
  }

  getProcessName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.processNameAr
      : this.processNameEn;
  }

  employeeName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? (this.employeeNameAr ?? '-')
      : (this.employeeNameEn ?? '-');
  }

  assigneeName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? (this.requestAssigneeNameAr ?? '-')
      : (this.requestAssigneeName ?? '-');
  }

  currentManagerName(): string {
    if (!this.managerLicenceUserId) return '-';

    const isAr = this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;

    return isAr ? (this.managerLicenceNameAr ?? '-') : (this.managerLicenceNameEn ?? '-');
  }
  name(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.nameAr
      : this.nameEn;
  }

  currentGeneralManagerName(): string {
    if (!this.generalManagerUserId) return '-';

    const isAr = this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;

    return isAr ? (this.generalManagerNameAr ?? '-') : (this.generalManagerNameEn ?? '-');
  }

  regionName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.regionNameAr
      : this.regionNameEn;
  }

  cityName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? this.cityNameAr
      : this.cityNameEn;
  }

  locationName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
      ? (this.locationNameAr ?? '-')
      : (this.locationNameEn ?? '-');
  }
}
