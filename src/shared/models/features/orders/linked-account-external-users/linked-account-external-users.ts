import { Validators } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { CustomValidators } from '@/validators/custom-validators';
import { LinkedAccountExternalUsersService } from '@/services/Orders/linked-account-external-users/linked-account-external-users.service';
import { LinkedAccountExternalUsersInterceptor } from '@/model-interceptors/orders/linked-account-external-users/linked-account-external-users.interceptor';

const { send, receive } = new LinkedAccountExternalUsersInterceptor();

@InterceptModel({ send, receive })
export class LinkedAccountExternalUsers extends BaseCrudModel<
  LinkedAccountExternalUsers,
  LinkedAccountExternalUsersService
> {
  override $$__service_name__$$: string = 'LinkedAccountExternalUsersService';

  declare accountNumber: number;

  declare managerPhone: string;
  declare managerNameEn: string;
  declare managerNameAr: string;
  declare managerEmail: string;
  declare managerId: number;

  declare isPhoneNumberVerified: boolean;

  declare entityTypeId: number;
  declare entityTypeNameEn: string;
  declare entityTypeNameAr: string;

  declare companyId: number;
  declare companyAnnualConfirmationDate?: string;
  declare companyCommercialRecord?: string;
  declare companyActivityCommercialType?: string;
  declare companySourceCommercialName?: string;
  declare companyNameEn: string;
  declare companyNameAr: string;
  declare companySSN: string;
  declare isServiceSuspended: boolean;
}
