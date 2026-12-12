import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { FactoryService } from '@/services/factory-service';
import { CustomValidators } from '@/validators/custom-validators';
import { CategoryService } from '@/services/Econnomic/Category.service';
import { CategoryInterceptor } from '@/model-interceptors/Economics/CategoryInteceptor.interceptor';

const { send, receive } = new CategoryInterceptor();

@InterceptModel({ send, receive })


export class Category extends BaseCrudModel<Category, CategoryService> {
  override $$__service_name__$$: string = 'CategoryService';
  declare nameEn: string;
  declare nameAr: string;
  declare fKClassificationGroupId: number;
  declare isActive: boolean;

  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getName(): string {
    return this.isEnglish() ? this.nameEn : this.nameAr;
  }
  isEnglish() {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  buildForm(FkgroupId: number) {
    const { nameEn, nameAr, fKClassificationGroupId } = this;
    return {
      fKClassificationGroupId: [FkgroupId ?? null, []],
      isActive: [this.isActive !== undefined ? this.isActive : true],
      nameEn: [
        nameEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
        ],
      ],

      nameAr: [
        nameAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],

      // privileges: [privileges, []],
    };
  }
}
