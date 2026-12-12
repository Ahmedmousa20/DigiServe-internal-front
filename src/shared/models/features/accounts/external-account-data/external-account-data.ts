import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { ExternalAccountDataService } from '@/services/accounts/external-account-data.service';

// One row per external user; id is the user's profile id.
export class ExternalAccountData extends BaseCrudModel<
  ExternalAccountData,
  ExternalAccountDataService
> {
  override $$__service_name__$$: string = 'ExternalAccountDataService';

  declare fkUserId: string;
  declare userName: string;
  declare nationalId: string;
  declare fullNameAr: string;
  declare fullNameEn: string | null;
  declare phoneNumber: string;
  declare email: string;
  declare nationalityId: number | null;
  declare nationalityAr: string | null;
  declare nationalityEn: string | null;
  declare isPhoneVerified: boolean;
  declare isEmailVerified: boolean;
  declare commercialRecords: string[];
  declare requestNumbers: string[];

  // Set by the update modal only: the supporting document for the change.
  declare attachmentDocId: string;
}
