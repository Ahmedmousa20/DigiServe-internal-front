import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { LanguageService } from '@/services/shared/language.service';
import { FactoryService } from '@/services/factory-service';
import { UserRoleService } from '@/services/auth/UserRole.service';
import { UserRoleInterceptor } from '@/model-interceptors/auth/userRole.interceptor';

const { send, receive } = new UserRoleInterceptor();

@InterceptModel({ send, receive })
export class UserRole extends BaseCrudModel<UserRole, UserRoleService> {
  override $$__service_name__$$: string = 'UserRoleService';

  declare name: string | null;
  declare roleName: string | null;
  declare roleId: string | null;
  declare roleNameAr: null;
  declare email: null;
  declare userName: null;
  declare phoneNumber: string;
  declare fullNameEn: string;
  declare fullNameAr: string;
  declare nationalId: string;
  declare passportNumber: string;
  declare address: string;

  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  // getName(): string {
  //   return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
  //     ? this.roleName
  //     : this.roleNameAr;
  // }

  // buildForm() {
  //   const { name,roleName, roleNameAr, email,userName ,phoneNumber} = this;
  //   return {
  //     roleName: [
  //       roleName,
  //       [
  //         Validators.required,
  //         Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
  //         Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
  //         CustomValidators.pattern('ENG_NUM'),
  //       ],
  //     ],

  //     roleNameAr: [
  //       roleNameAr,
  //       [
  //         Validators.required,

  //         Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
  //         Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
  //         CustomValidators.pattern('AR_NUM'),
  //       ],
  //     ],

  //     name: [name, [Validators.required]],
  //   };
  // }
}
