import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { NonObjectionInterceptor } from '@/model-interceptors/setting/NonObjection/NonObjection.interceptor';
import { FactoryService } from '@/services/factory-service';
import { NonObjectionService } from '@/services/setting/NonObjection/NonObjection.service';
import { LanguageService } from '@/services/shared/language.service';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new NonObjectionInterceptor();

@InterceptModel({ send, receive })
export class NonObjection extends BaseCrudModel<NonObjection, NonObjectionService> {
  override $$__service_name__$$: string = 'NonObjectionService';
  declare nameEn: string;
  declare nameAr: string;
  declare fkCategoryEntityId: number;
  declare email: string;
  declare enumValueEn: string;
  declare enumValueAr: string;
  declare isActive?: boolean;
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
    const { nameEn, nameAr, fkCategoryEntityId, isActive, email } = this;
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

      email: [email, [Validators.required, CustomValidators.pattern('EMAIL')]],

      fkCategoryEntityId: [fkCategoryEntityId, [Validators.required]],

      isActive: [isActive !== undefined ? isActive : true],
    };
  }
}
