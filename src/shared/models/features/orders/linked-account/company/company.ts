import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import { Validators } from '@angular/forms';
import { CustomValidators } from '@/validators/custom-validators';
import { FactoryService } from '@/services/factory-service';
import { LanguageService } from '@/services/shared/language.service';
import { LANGUAGE_ENUM } from '@/enums/language-enum';
import { CompanyInterceptor } from '@/model-interceptors/orders/linked-account/company/company.interceptor';
import { CompanyService } from '@/services/Orders/company/company.service';


const { send, receive } = new CompanyInterceptor();

@InterceptModel({ send, receive })
export class Company extends BaseCrudModel<Company, CompanyService> {
  override $$__service_name__$$: string = 'CompanyService';

  declare name: string;
  declare nameAr: string;
  declare unionNumber: string;
  declare activityCommercialType: string;
  declare activityCommercialTypeAr: string;
  declare sourceCommercialName?: string;
  declare licanceStatus: string;
  declare licanceStatusAr: string;
  declare startLicanceDate: Date;
  declare annualConfirmationDate: Date;
  declare phoneNumber: string;
  declare companyType: string;
  declare companyTypeAr: string;
  declare ownerName?: string;
  declare ssn: string;
  declare publicName?: string;
  declare licanceCountryNumber?: string;
  declare buildingNumber?: string;
  declare regionName: string;
  declare regionNameAr: string;
  declare postNumber?: string;
  declare isPhoneNumberVerified: boolean;
  declare street?: string;
  declare city: string;
  declare cityAr: string;
  declare additionalNumber?: string;
  declare websiteUrl?: string;
  declare email: string;
  declare isEmailVerified: boolean;
  declare rulesAcceptance: boolean;
  declare linkedAccountId: number;
  private languageService?: LanguageService;

  constructor() {
    super();
    this.languageService = FactoryService.getService('LanguageService');
  }

  /**
   * Returns company display name depending on selected language
   */
  getName(): string {
    return this.languageService?.getCurrentLanguage() === LANGUAGE_ENUM.ENGLISH
      ? (this.name ?? '')
      : (this.nameAr ?? this.name ?? '');
  }

  /**
   * Reactive form builder
   */
  buildForm() {
    const {
      name,
      nameAr,
      email,
      phoneNumber,
      websiteUrl,
      companyType,
      licanceStatus,
      city,
      regionName,
      ownerName,
    } = this;

    return {
      name: [
        name,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      nameAr: [
        nameAr,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ARABIC_NAME_MAX),
          CustomValidators.pattern('AR_NUM'),
        ],
      ],
      email: [email, [Validators.email, Validators.maxLength(150)]],

      websiteUrl: [websiteUrl, [Validators.maxLength(200)]],
      companyType: [companyType],
      licanceStatus: [licanceStatus],
      city: [city],
      regionName: [regionName],
      ownerName: [ownerName],
      isActive: [true],
    };
  }
}
