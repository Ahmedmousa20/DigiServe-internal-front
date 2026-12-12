import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { EconomicSectionInterceptor } from '@/model-interceptors/economic-classification/economic-section.interceptor';
import { FactoryService } from '@/services/factory-service';
import { EconomicSectionService } from '@/services/features/economic-classification/economic-section.service';
import { LanguageService } from '@/services/shared/language.service';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new EconomicSectionInterceptor();

@InterceptModel({ send, receive })
export class EconomicSection extends BaseCrudModel<EconomicSection, EconomicSectionService> {
  override $$__service_name__$$: string = 'EconomicSectionService';
  declare nameAr: string;
  declare nameEn: string;
  declare terms: string;
  isActive: boolean = true;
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

  buildForm() {
    const { nameAr, nameEn, terms, isActive } = this;
    return {
      nameAr: [
        nameAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      nameEn: [
        nameEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      terms: [terms, [Validators.required]],
      isActive: [isActive, [Validators.required]],
    };
  }
}
