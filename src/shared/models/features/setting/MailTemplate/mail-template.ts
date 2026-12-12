import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { HomePageSettingInterceptor } from '@/model-interceptors/setting/home-page-setting.interceptor';
import { FactoryService } from '@/services/factory-service';
import { MailTemplateService } from '@/services/setting/MailTemplate/mail-template.service';
import { LanguageService } from '@/services/shared/language.service';
import { CustomValidators } from '@/validators/custom-validators';
import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';

const { send, receive } = new HomePageSettingInterceptor();

@InterceptModel({ send, receive })
export class MailTemplate extends BaseCrudModel<MailTemplate, MailTemplateService> {
  override $$__service_name__$$: string = 'MailTemplateService';
  declare address: string;
  declare addressAr: string;
  declare fkMessageTypeId: number;
  declare description: string;
  declare descriptionAr: string;
  declare messageTypeAr: string;
  declare messageTypeE: string;
  declare isActive: boolean;
  declare concurrencyUpdateVersion: string;
  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  //   getName(): string {
  //     return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
  //       ? this.address
  //       : this.addressAr;
  //   }

  getType(): string {
    return this.languageService?.getCurrentLanguage() == LANGUAGE_ENUM.ENGLISH
      ? this.messageTypeE
      : this.messageTypeAr;
  }

  buildForm() {
    const { address, addressAr, fkMessageTypeId, description, descriptionAr, isActive } = this;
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
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      fkMessageTypeId: [
        fkMessageTypeId,
        [
          // Validators.required,
          //   Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          //   Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
        ],
      ],

      description: [
        description,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          //CustomValidators.pattern('ENG_NUM'),
        ],
      ],

      descriptionAr: [
        descriptionAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          //CustomValidators.pattern('AR_NUM'),
        ],
      ],

      isActive: [isActive !== undefined ? isActive : true],
    };
  }
}
