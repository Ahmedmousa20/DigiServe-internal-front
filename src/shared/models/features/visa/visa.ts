import { BaseCrudModel } from "@/abstracts/base-crud-model";
import { LANGUAGE_ENUM } from "@/enums/language-enum";
import { VisaInterceptor } from "@/model-interceptors/visa/visa.interceptor";
import { FactoryService } from "@/services/factory-service";
import { VisaService } from "@/services/features/visa/visa.service";
import { LanguageService } from "@/services/shared/language.service";
import { InterceptModel } from "cast-response";

const { send, receive } = new VisaInterceptor();

@InterceptModel({ send, receive })
export class Visa extends BaseCrudModel<
    Visa,
    VisaService
> {
    override $$__service_name__$$: string = 'VisaService';
    declare applicationNumber: string;
    declare creationDate: Date;
    declare entityAr: string;
    declare entityEn: string;
    declare parentApplicationNumber: string;
    declare shortName: string;
    declare serviceNameAr: string;
    declare serviceNameEn: string;
    declare parentIssueDateGregorian: Date | null;
    declare statusNameAr: string;
    declare statusNameEn: string;
    declare employeeNameAr: string;
    declare employeeNameEn: string;
    declare requestNumber: string;
    declare fkStatusId: number;
    declare fkServiceId: number;
    declare visible: boolean;

    private languageService?: LanguageService;
    constructor() {
        super();
        this.languageService = FactoryService.getService('LanguageService');
    }

    statusName(): string {
        return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
            ? this.statusNameAr
            : this.statusNameEn;
    }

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

    //   applicantName(): string {
    //     return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
    //       ? this.applicantNameAr
    //       : this.applicantNameEn;
    //   }

    //   getProcessName(): string {
    //     return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
    //       ? this.processNameAr
    //       : this.processNameEn;
    //   }

    employeeName(): string {
        return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
            ? (this.employeeNameAr ?? '-')
            : (this.employeeNameEn ?? '-');
    }

    //   assigneeName(): string {
    //     return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
    //       ? (this.requestAssigneeNameAr ?? '-')
    //       : (this.requestAssigneeName ?? '-');
    //   }

    //   currentManagerName(): string {
    //     if (!this.managerLicenceUserId) return '-';

    //     const isAr = this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;

    //     return isAr ? (this.managerLicenceNameAr ?? '-') : (this.managerLicenceNameEn ?? '-');
    //   }
    //   name(): string {
    //     return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ARABIC
    //       ? this.nameAr
    //       : this.nameEn;
    //   }

    //   currentGeneralManagerName(): string {
    //     if (!this.generalManagerUserId) return '-';

    //     const isAr = this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ARABIC;

    //     return isAr ? (this.generalManagerNameAr ?? '-') : (this.generalManagerNameEn ?? '-');
    //   }
}