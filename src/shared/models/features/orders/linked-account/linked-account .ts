import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { LinkedAccountService } from '@/services/Orders/linked-account.service';
import { LinkedAccountInterceptor } from '@/model-interceptors/orders/linked-account/linked-account.interceptor';
import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { CustomValidators } from '@/validators/custom-validators';
import { Company } from './company/company';
import { Invoice } from '@/models/payment/invoice';

const { send, receive } = new LinkedAccountInterceptor();

@InterceptModel({ send, receive })
export class LinkedAccount extends BaseCrudModel<LinkedAccount, LinkedAccountService> {
  override $$__service_name__$$: string = 'LinkedAccountService';

  declare entityTypeId: number;
  declare entityTypeNameEn: string;
  declare entityTypeNameAr: string;

  declare companyNameEn: string;
  declare companyNameAr: string;

  declare managerNameEn: string;
  declare managerNameAr: string;

  declare statusNameEn: string;
  declare statusNameAr: string;
  declare phoneNumber: string;
  declare email: string;
  declare companyCommercialRecord?: string;
  declare companySSN?: string;
  declare statusId: number;
  declare isPhoneNumberVerified?: boolean;
  declare managerId?: number;
  declare isActive: number;
  declare company?: Company;
  declare professionalScientificHealthAssociation?: any;
  declare trainingCenter?: any;
  declare availableServices?: any;
  declare charitableOrganization?: any;
  declare governmental?: any;
  declare invoice?: Invoice | null;
  declare arDocId?: string;
  declare enDocId?: string;
  declare requestNumber?: string;
  declare entityType?: any;
  declare status?: any;
  declare creationDate?: any;
  declare requestId?: string;
  declare name?: string;
  declare nameAr?: string;

  constructor() {
    super();
  }

  buildForm() {
    const {
      entityTypeId,
      entityTypeNameEn,
      entityTypeNameAr,
      companyNameEn,
      companyNameAr,
      managerNameEn,
      managerNameAr,
      phoneNumber,
      email,
      companyCommercialRecord,
      companySSN,
      statusId,
      isPhoneNumberVerified,
    } = this;

    return {
      entityTypeId: [entityTypeId, [Validators.required]],
      entityName: [
        entityTypeNameEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      managerName: [
        companyNameEn,
        [
          Validators.required,
          Validators.maxLength(CustomValidators.defaultLengths.ENGLISH_NAME_MAX),
          Validators.minLength(CustomValidators.defaultLengths.MIN_LENGTH),
          CustomValidators.pattern('ENG_NUM'),
        ],
      ],
      phoneNumber: [
        phoneNumber,
        [
          Validators.required,
          // CustomValidators.pattern('MOBILE'),
        ],
      ],
      email: [email, [Validators.required, CustomValidators.pattern('EMAIL')]],
      commercialRecord: [companyCommercialRecord, [Validators.maxLength(50)]],
      idOrPassport: [companySSN, [Validators.maxLength(50)]],
      statusId: [statusId, [Validators.required]],
      isPhoneNumberVerified: [isPhoneNumberVerified !== undefined ? isPhoneNumberVerified : false],
    };
  }
}
