import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { LookupInterceptor } from '@/model-interceptors/lookups/Lookup/lookup.interceptor';
import { SubLookupInterceptor } from '@/model-interceptors/lookups/SubLookup/Sublookup.interceptor';
import { FactoryService } from '@/services/factory-service';
import { SubLookupService } from '@/services/lookups/SubLookup/Sublookup.service';
import { LanguageService } from '@/services/shared/language.service';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new SubLookupInterceptor();

@InterceptModel({ send, receive })
export class SubLookup extends BaseCrudModel<SubLookup, SubLookupService> {
  override $$__service_name__$$: string = 'SubLookupService';
  declare subLookupAr: string;
  declare subLookupEn: string;
  declare fkLookupId: number;
  declare isActive?: boolean;
  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getName(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? this.subLookupAr
      : this.subLookupEn;
  }

  buildForm() {
    const { subLookupAr, subLookupEn, fkLookupId, isActive } = this;
    return {
      subLookupAr: [
        subLookupAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      subLookupEn: [
        subLookupEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],

      fkLookupId: [
        fkLookupId,
        [
          
        ],
      ],

      isActive: [isActive !== undefined ? isActive : true],
    };
  }
}
