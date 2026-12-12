import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { FactoryService } from '@/services/factory-service';
import { LanguageService } from '@/services/shared/language.service';
import { RegionInterceptor } from '@/model-interceptors/lookups/region.interceptor';
import { RegionService } from '@/services/lookups/region.service';
import { PrivacypolicyService } from '@/services/lookups/Privacy/privacypolicy.service';
import { PrivacyInteceptor } from '@/model-interceptors/lookups/Privacy/Privacy.interceptor';

const { send, receive } = new PrivacyInteceptor();

@InterceptModel({ send, receive })
export class PrivacyPolicy extends BaseCrudModel<PrivacyPolicy, PrivacypolicyService> {
  override $$__service_name__$$: string = 'PrivacypolicyService';
  declare addressAr: string;
  declare address: string;
  declare descreptionAr: string;
  declare descreption: string;
  private languageService!: LanguageService;
  declare isActive: boolean;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getName(): string {
    return this.languageService.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? this.descreption
      : this.descreptionAr;
  }

  buildForm() {
    const { isActive, address, addressAr, descreption, descreptionAr } = this;
    return {
      address: [
        address,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),   
        ],
      ],
      addressAr: [
        addressAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],

      descreption: [
        descreption,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.DESC),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      descreptionAr: [
        descreptionAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.DESC),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      isActive: [isActive !== undefined ? isActive : true],
    };
  }
}
