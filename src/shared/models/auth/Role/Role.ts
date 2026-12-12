import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { FactoryService } from '@/services/factory-service';
import { RoleService } from '@/services/auth/Role.sevice';
import { RoleInterceptor } from '@/model-interceptors/auth/role.interceptor';


const { send, receive } = new RoleInterceptor();

@InterceptModel({ send, receive })
export class Role extends BaseCrudModel<Role, RoleService> {
  override $$__service_name__$$: string = 'RoleService';
  declare roleName: string;
  declare roleNameAr: string;
  declare name: string;

  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? this.roleName
      : this.roleName;
  }

  buildForm() {
    const { roleName, roleNameAr, name } = this;
    return {
      roleName: [
        roleName,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],

      roleNameAr: [
        roleNameAr,
        [
          Validators.required,

          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],

      name: [name, [Validators.required]],
    };
  }
}
