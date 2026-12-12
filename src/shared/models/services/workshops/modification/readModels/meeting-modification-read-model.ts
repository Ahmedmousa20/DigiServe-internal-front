import { SubLookup } from '@/models/features/lookups/SubLookup/Sublookup';
import { WorkshopHallSummary } from './workshop-hall-summary';
import { Invoice } from '@/models/payment/invoice';
import { Lookup } from '@/models/features/lookups/Lookup/lookup';
import { EnumValue } from '@/models/features/setting/enumValue';
import { CreateOrUpdateCapabilitiesHeadquarter } from './CreateOrUpdateCapabilitiesHeadquarter';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { MeetingRequestApprovalModel } from '../../new/WorkshopReadModel';
import { userProfile } from '@/models/features/Login/Profile';

export interface MeetingModificationReadModel {
  id: number;

  requestNumber: string;
  applicationNumber: string;

  regionId?: number;
  cityId?: number;
  locationCategoryId?: number;
  locationId?: number;
  lectureDate?: Date | string;
  numberRegions?: number;
  amountOfRentedArea?: number;

  nameEn: string;
  nameAr: string;
  shortName: string;

  editResone?: string; // keep
  editReason?: string; // keep

  issueAppointment?: string | null;
  dueAppointment?: string | null;

  creationDate: string | Date;

  issueDateGregorian?: string | Date | null;
  dueDateGregorian?: string | Date | null;
  issueDateHijri?: string | null;
  dueDateHijri?: string;

  isActive?: boolean;
  city?: SubLookup | null;
  region?: Lookup | null;
  locationCategory?: Lookup | null;
  location?: CreateOrUpdateCapabilitiesHeadquarter | null;

  // Inbox/extra
  employeeNameAr?: string;
  employeeName?: string;

  statusNameAr?: string;
  statusName?: string;
  statusId: number; // keep required like your old fkStatusId

  // base/original request status
  baseStatusNameAr?: string;
  baseStatusName?: string;
  baseStatusId?: number;

  serviceNameAr?: string;
  serviceName?: string;

  // Base request text fields
  baseCityNameAr?: string;
  baseCityName?: string;
  baseLocationNameAr?: string;
  baseLocationName?: string;
  baseRegionAr?: string;
  baseRegion?: string;

  // Current/modification text fields
  cityNameAr?: string;
  cityName?: string;
  locationNameAr?: string;
  locationName?: string;
  regionNameAr?: string;
  regionName?: string;

  durationDays?: number;

  // Docs
  generalEventPlanDocId?: string;
  bookingAttachmentDocId?: string;

  // Halls/areas
  numberHalls?: number;
  totalArea?: number;
  effectiveRentedArea?: number;

  halls?: WorkshopHallSummary[] | null;

  applicationInbox?: ApplicationInboxRequest | null;

  invoice?: Invoice[] | null;

  requestActionLogs: RequestActionLog[];
  isDateChanged: boolean;
  isPlaceChanged: boolean;
  requestAssigneeNameAr: string;
  requestAssigneeNameEn: string;
  meetingRequestApprovalModel: MeetingRequestApprovalModel;
  creationUser: userProfile;
  conditionsAndTermsApproval: boolean;

  financialFeesApproval: boolean;

  informationCorrectApproval: boolean;
  fkCompanyId: number;
  entityTypeId: number;
  fkEntityId: number;
  entityAr: string;
  entity: string;
  fkEntityStatusId: number;
  entityNameAr: string;
  entityNameEn: string;
}
