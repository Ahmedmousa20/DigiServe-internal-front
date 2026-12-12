import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { FactoryService } from '@/services/factory-service';
import { ProfileService } from '@/services/Login/Profile.service';
import { ProfileInterceptor } from '@/model-interceptors/lookups/Login/Profile.interceptor';
import { CustomValidators } from '@/validators/custom-validators';
import { LinkedAccount } from '../orders/linked-account/linked-account ';
import { Lookup } from '../lookups/Lookup/lookup';

const { send, receive } = new ProfileInterceptor();

@InterceptModel({ send, receive })
export class userProfile extends BaseCrudModel<userProfile, ProfileService> {
  override $$__service_name__$$: string = 'ProfileService';
  declare fullNameEn: string;
  declare fullNameAr: string;
  declare firstNameAr: string;
  declare firstName: string;
  declare lastNameAr: string;
  declare lastName: string;
  declare nationalId: string;
  declare email: string;
  declare confirmEmail: string;
  declare phoneNumber: string;
  declare phone: string;
  declare isSecret: string;
  declare isVacation: string;
  declare canPrint: string;
  declare profilePhoto: string;
  declare concurrencyUpdateVersion: string;
  declare fkUserId: string;
  declare creationUserId: string;
  declare rolesToUser: any;
  declare jobAr: string;
  declare jobEn: string;
  declare departmentAr: string;
  declare departmentEn: string;
  declare userName: string;
  declare isActive: boolean;
  declare password: string;
  declare confirmPassword: string;
  declare fkJobId: number;
  declare fkDepartmentId: number;
  declare birthDate?: Date | string;
  declare nationalityId?: number;
  declare genderId?: number;
  declare educationLevelId?: number;
  declare regionId?: number;
  declare cityId?: number;
  declare city?: Lookup;
  declare gender?: Lookup;
  declare educationLevel?: Lookup;
  declare region?: Lookup;
  declare nationality?: Lookup;

  declare linkedAccount?: LinkedAccount;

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
      phoneNumber,
      password,
      confirmPassword,
      fkJobId,
      fkDepartmentId,
      userName,
      isActive,
      rolesToUser,
    } = this;
    return {
      fullNameEn: [
        fullNameEn,
        [
          // Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
        ],
      ],
      // fullNameAr: [fullNameAr, [Validators.required]],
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
      password: [password, [Validators.required, CustomValidators.pattern('PASSWORD')]],
      confirmPassword: [
        confirmPassword,
        [Validators.required, CustomValidators.pattern('PASSWORD')],
      ],
      fkJobId: [fkJobId, [Validators.required]],
      fkDepartmentId: [fkDepartmentId, [Validators.required]],
      userName: [userName, [Validators.required]],
      isActive: [isActive ?? true, []],
      rolesToUser: [rolesToUser, []],
      // privileges: [privileges, []],
    };
  }
}
