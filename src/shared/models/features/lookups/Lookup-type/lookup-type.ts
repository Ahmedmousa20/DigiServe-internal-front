import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LookupTypeInterceptor } from '@/model-interceptors/lookups/LookupType/lookup-type.interceptor';
import { FactoryService } from '@/services/factory-service';
import { LookupTypeService } from '@/services/lookups/LookupType/LookupType.service';
import { LanguageService } from '@/services/shared/language.service';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new LookupTypeInterceptor();

@InterceptModel({ send, receive })
export class LookupType extends BaseCrudModel<LookupType, LookupTypeService> {
  override $$__service_name__$$: string = 'LookupTypeService';
  declare typeAr: string;
  declare typeEn: string;
  declare isActive?: boolean;
  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? this.typeAr
      : this.typeEn;
  }

  buildForm() {
    const { typeAr, typeEn, isActive } = this;
    return {
      typeAr: [
        typeAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      typeEn: [
        typeEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      isActive: [isActive !== undefined ? isActive : true],
    };
  }
}
