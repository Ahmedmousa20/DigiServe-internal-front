import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { FactoryService } from '@/services/factory-service';
import { CustomValidators } from '@/validators/custom-validators';
import { GroupService } from '@/services/Econnomic/Group.service';
import { GroupInterceptor } from '@/model-interceptors/Economics/GroupInterceptor';

const { send, receive } = new GroupInterceptor();

@InterceptModel({ send, receive })
export class Group extends BaseCrudModel<Group, GroupService> {
  override $$__service_name__$$: string = 'GroupService';
  declare name: string;
  declare nameAr: string;
  declare sectionId: number;
  declare isActive: boolean;

  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  getName(): string {
    return this.isEnglish() ? this.name : this.nameAr;
  }
  isEnglish() {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH;
  }

  buildForm(FksectionId:number) {
    const { name, nameAr, sectionId } = this;
    return {
        sectionId: [FksectionId ?? null, []],
      isActive: [this.isActive !== undefined ? this.isActive : true],
      name: [
        name,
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
