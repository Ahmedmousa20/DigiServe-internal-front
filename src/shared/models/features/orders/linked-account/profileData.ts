import { AddressData } from './addressData';
import { AvailableServices } from './availableServices';
import { GovernmentMainData } from './governmentMainData';
import { HeaderData } from './headerData';
import { LinkedAccount } from './linked-account ';
import { Invoice } from '@/models/payment/invoice';
import { CapabilitiesHeadquarter } from '@/models/features/linked-accounts/capabilities-headquarter';

/**
 * Response of `GET /linked-accounts/GetProfileData/{id}`.
 *
 * Exactly one of the `*MainData` blocks is populated, depending on `entityTypeId`;
 * the others come back as `null`. The embedded `linkedAccount` still carries the
 * nested entity objects (`company`, `governmental`, `trainingCenter`, ...) with their
 * un-prefixed field names, which is what the per-type detail sections bind to.
 */
export class ProfileData {
  id?: number;
  requestNumber?: number;
  entityTypeId?: number;
  requestId?: string;
  declare arDocId?: string;
  declare enDocId?: string;
  headerData?: HeaderData;
  /** Companies (entity types 1, 2). Fields are prefixed with `company`. */
  companyMainData?: any;
  /** Speakers (entity type 10). Fields are prefixed with `speaker`. */
  speakerMainData?: any;
  /** Hosting venues (entity type 4). Fields are prefixed with `capabilitiesHeadquarter`. */
  capabilitiesHeadquarterMainData?: any;
  /**
   * Hosting venues only. The raw `capabilities-headquarters/GetByLinkedAccountId` record,
   * attached by `ProfileDataResolver` because the profile DTO lacks the venue-level
   * `subCategory` and `ownership` lookups. `null` when that call fails.
   */
  capabilitiesHeadquarter?: CapabilitiesHeadquarter | null;
  professionalScientificHealthAssociationMainData?: any;
  trainingCenterMainData?: any;
  charitableOrganizationMainData?: any;
  addressData?: AddressData;
  /** Speakers only; `null` for every other entity type. */
  speakerPastEvents?: any[] | null;
  governmentMainData?: GovernmentMainData;
  availableServices?: AvailableServices[];
  invoiceData?: Invoice | null;
  linkedAccount!: LinkedAccount;
}
