import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LookupInterceptor } from '@/model-interceptors/lookups/Lookup/lookup.interceptor';
import { LookupTypeInterceptor } from '@/model-interceptors/lookups/LookupType/lookup-type.interceptor';
import { FactoryService } from '@/services/factory-service';
import { LookupService } from '@/services/lookups/Lookup/lookup.service';
import { LookupTypeService } from '@/services/lookups/LookupType/LookupType.service';
import { LanguageService } from '@/services/shared/language.service';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new LookupInterceptor();

@InterceptModel({ send, receive })
export class Lookup extends BaseCrudModel<Lookup, LookupService> {
  override $$__service_name__$$: string = 'LookupService';
  declare lookupAr: string;
  declare lookupEn: string;
  declare fkLookupTypeId: number;
  declare isActive?: boolean;
  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? this.lookupAr
      : this.lookupAr;
  }

  buildForm() {
    const { lookupAr, lookupEn, fkLookupTypeId, isActive } = this;
    return {
      lookupAr: [
        lookupAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      lookupEn: [
        lookupEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],

      fkLookupTypeId: [
        fkLookupTypeId,
        [
          
        ],
      ],

      isActive: [isActive !== undefined ? isActive : true],
    };
  }
}
