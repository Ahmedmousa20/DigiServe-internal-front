import { InterceptModel } from 'cast-response';
import { EnumValue } from '../setting/enumValue';
import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { CapabilitiesHeadquarterService } from '@/services/features/linked-account/capabilities-headquarter.service';
import { capabilitiesHeadquarterInterceptor } from '@/model-interceptors/linked-accounts/capabilities-headquarter.interceptor';

const { send, receive } = new capabilitiesHeadquarterInterceptor();

@InterceptModel({ send, receive })
export class CapabilitiesHeadquarter extends BaseCrudModel<
  CapabilitiesHeadquarter,
  CapabilitiesHeadquarterService
> {
  $$__service_name__$$: string = 'CapabilitiesHeadquarterService';

  fkLinkedAccountId!: number;
  unionNumber!: string;

  nameAr!: string;
  nameEn!: string;

  commercialActivityType!: string;
  sourceOfCommercialLicense!: string;

  ceoNameAr!: string;
  ceoNameEn!: string;

  ssn!: string;

  issueDate!: string;
  dueDate!: string;

  promotionalName!: string;

  fkTypeId!: number;
  fkCategoryId!: number;
  fkSubCategoryId!: number;

  totalArea!: number;
  totalReceptionArea!: number;

  numberParkingSpaces!: number;

  bioAr!: string;
  bioEn!: string;

  marketingDocId!: string | null;
  ownershipCertificateDocId!: string;

  myCountryLicenseNumber!: string;
  myCountryLicenseDocId!: string;

  safetyLicenseNumber!: string;
  safetyLicenseDocId!: string;

  touristLicenseNumber!: string;
  touristLicenseDocId!: string;

  tourismDueDate!: string; // ISO string from API (DateTime)

  totalRantedArea!: number;
  roomsCount!: number;
  starsCount!: number;

  email!: string;
  phone!: string;

  buildingNumber!: string;
  postalCode!: string;

  destrict!: string;
  street!: string;

  fkCityId!: number;

  subNumber!: string;
  shortAddress!: string;

  websiteUrl?: string | null;

  rulesAndConditionsAcceptance!: boolean;

  type!: EnumValue;
  category!: EnumValue;
  subCategory!: any;
  city!: any;

  halls: any = [];

  linkedAccount!: any;
  ownership!: any;
}
