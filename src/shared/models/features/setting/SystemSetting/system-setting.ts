import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { SystemSettingInterceptor } from '@/model-interceptors/setting/system-setting.interceptor';
import { FactoryService } from '@/services/factory-service';
import { SystemSettingService } from '@/services/setting/system-setting.service';
import { LanguageService } from '@/services/shared/language.service';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new SystemSettingInterceptor();

@InterceptModel({ send, receive })
export class SystemSetting extends BaseCrudModel<SystemSetting, SystemSettingService> {
  override $$__service_name__$$: string = 'SystemSettingService';
  declare nameAr: string;
  declare nameEn: string;
  declare typeId: number;
  declare value: number;
  declare serviceNameAr: string;
  declare serviceNameEn: string;
  declare id: number;
  declare key: string;

  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? this.nameEn
      : this.nameAr;
  }
  getTypeName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? this.serviceNameEn
      : this.serviceNameAr;
  }

  buildForm() {
    const { nameAr, nameEn, typeId, value } = this;
    return {
      nameAr: [
        { value: nameAr, disabled: true },
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      nameEn: [
        { value: nameEn, disabled: true },
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      typeId: [{ value: typeId, disabled: true }, , [Validators.required]],
      value: [value, [Validators.required, Validators.min(1)]],
    };
  }
}
