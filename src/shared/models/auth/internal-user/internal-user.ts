import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { InternalUserInterceptor } from '@/model-interceptors/auth/internal-user.interceptor';
import { InternalUserService } from '@/services/auth/internal-user.service';
import { FactoryService } from '@/services/factory-service';
import { LanguageService } from '@/services/shared/language.service';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new InternalUserInterceptor();

@InterceptModel({ send, receive })
export class InternalUserProfile extends BaseCrudModel<InternalUserProfile, InternalUserService> {
  override $$__service_name__$$: string = 'InternalUserService';
  declare fullNameEn: string;
  declare fullNameAr: string;
  declare nationalId: string;
  declare email: string;
  declare confirmEmail: string;
  declare phoneNumber: string;
  declare jobAr: string;
  declare jobEn: string;
  declare departmentAr: string;
  declare departmentEn: string;
  declare isActive: boolean;
  declare fkJobId: number;
  declare fkDepartmentId: number;
  declare rolesToUser: any;
  /** Identity id - the key UpdateInternalUserProfileHandler updates by, not `id`. */
  declare fkUserId: string;

  declare creationDate: string;
  declare lastUpdateDate: string;

  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }
  getName(): string {
    return this.isEnglish() ? this.fullNameEn : this.fullNameAr;
  }
  isEnglish() {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  getJobTitleName(): string {
    return this.isEnglish() ? this.jobEn : this.jobAr;
  }

  getDepartmentName(): string {
    return this.isEnglish() ? this.departmentEn : this.departmentAr;
  }

  buildForm() {
    const {
      email,
      confirmEmail,
      fullNameEn,
      fullNameAr,
      phoneNumber,
      fkJobId,
      fkDepartmentId,
      isActive,
      rolesToUser,
      nationalId,
    } = this;
    return {
      fullNameEn: [
        fullNameEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      fullNameAr: [
        fullNameAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      email: [email, [Validators.required, CustomValidators.pattern('EMAIL')]],
      confirmEmail: [confirmEmail, [Validators.required, CustomValidators.pattern('EMAIL')]],
      phoneNumber: [
        phoneNumber,
        [
          Validators.required,
          // CustomValidators.pattern('PHONE_NUMBER'), // your regex validator
          CustomValidators.pattern('SAUDI_NUMBER'),
        ],
      ],
      fkJobId: [fkJobId, [Validators.required]],
      fkDepartmentId: [fkDepartmentId, [Validators.required]],
      nationalId: [
        nationalId,
        [
          Validators.required,
          CustomValidators.pattern('NUMER_ONLY'),
          Validators.minLength(CustomValidators.defaultLengths.QID_MIN),
          Validators.maxLength(CustomValidators.defaultLengths.QID_MAX),
        ],
      ],
      isActive: [isActive ?? true, []],
      rolesToUser: [rolesToUser, [Validators.required]],
      // privileges: [privileges, []],
    };
  }
}
