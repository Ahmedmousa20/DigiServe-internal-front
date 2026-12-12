import { userProfile } from "@/models/features/Login/Profile";
import { Lookup } from "@/models/features/lookups/Lookup/lookup";

export type Nullable<T> = T | null;

// ===== Service =====
export interface ServiceModel {
  id: number;
  nameAr: string;
  name: string;
  descriptionAr: string;
  description: string;
  isActive: boolean;
  icon: string | null;
  parentServiceId: number | null;
  parentServiceName: string | null;
  subServices: any[];        // لو عندك نوعهم في الباك ضيفه
  serviceEntityTypes: any[]; // لو عندك نوعهم في الباك ضيفه
  creationDate: string;
  creationUserId: number;
  lastUpdateDate: string;
  lastUpdateUserId: number;
}

export interface EconomicSectionModel {
  nameAr: string;
  nameEn: string;
  terms: string;
  isActive: boolean;
  id: number;
  creationDate: string;
  creationUserId: number;
  lastUpdateDate: string;
  lastUpdateUserId: number | null;
}

export interface GroupModel {
  nameAr: string;
  name: string;
  isActive: boolean;
  sectionId: number;
  id: number;
  creationDate: string;
  creationUserId: number | null;
  lastUpdateDate: string;
  lastUpdateUserId: number;
  creationUser: any | null;
  lastUpdateUser: any | null;
}

export interface CategoryModel {
  nameAr: string;
  nameEn: string;
  isActive: boolean;
  fKClassificationGroupId: number;
  id: number;
  creationDate: string;
  creationUserId: number | null;
  lastUpdateDate: string | null;
  lastUpdateUserId: number | null;
  creationUser: any | null;
  lastUpdateUser: any | null;
}

export interface LookupModel {
  lookupAr: string;
  lookupEn: string;
  isActive: boolean;
  fkLookupTypeId: number;
  id: number;
  creationDate: string;
  creationUserId: number | null;
  lastUpdateDate: string | null;
  lastUpdateUserId: number | null;
}

export interface MeetingRequestCategoryAndAddressModel {
  service: ServiceModel;
  economicSection: EconomicSectionModel;
  group: GroupModel;
  category: CategoryModel;
  participantType: LookupModel;

  fkEconomicSectionId: number;
  fkGroupId: number;
  fkCategoryId: number;
  fkActiveParticipantId: number;

  activeParticipantName: string;
  description: string;

  localAttendeesNumber: number;
  internationalAttendeesNumber: number;
  levelOfMediaCoveragesSepratedByComma: any;
  issueDateGregorian: string | null | undefined;
  issueDateHijri: string | null | undefined;
  dueDateGregorian: string;
  issueAppointment: string | null | undefined;
  dueAppointment: string | null | undefined;
  levelOfMmediaCoverageIds: any[]; // لو نوعها known اعمله
  fkParticipantTypeId: number;
  activeParticipant: Lookup;
}

// ===== Request Data =====
export interface MeetingRequestDataModel {
  nameEn: string;
  nameAr: string;
  shortName: string;
  issueAppointment: string | null | undefined;
  dueAppointment:  string | null | undefined;
  creationDate: string;
}

// ===== Owner =====
export interface EventManagerModel {
  fkUserProfileId: number;
  fkDocumentTypeId: number;
  documentNumber: string;

  fullNameAr: string;
  fullNameEn: string;

  fkGanderId: number;
  fkNationalityId: number;

  phoneNumber: string;
  replacementPhoneNumber: string;
  email: string;

  fkEducationLevelId: number;

  documentType: any | null;
  nationality: LookupModel;
  educationLevel: LookupModel;
  gander: any | null;
  userProfile: any | null;

  id: number;
  creationDate: string;
  creationUserId: number;
  lastUpdateDate: string | null;
  lastUpdateUserId: number | null;

  creationUser: any | null;
  lastUpdateUser: any | null;
}

export interface MeetingRequestOwnerDataModel {
  eventManager: EventManagerModel;

  isGovernmentAgency: boolean;
  insideTheKingdom: boolean;

  unifiedNumber: string;
  attachmentUrl: string;

  fkEventManagerId: number;

  ownerName: string;
  commercialActivityName: string;
  officialAssigneeName: string;
  creationUser: userProfile;
  email: string;
  phoneNumber: string;
}

// ===== Host Place / Halls =====
export interface HallModel {
  nameAr: string;
  nameEn: string;
  capacity: number;
  totalArea: number;
  registerArea: number;
  priceForRentPerDay: number;
  isPriceIncludesProvidedServices: boolean;

  id: number;
  creationDate: string;
  creationUserId: number;
  lastUpdateDate: string;
  lastUpdateUserId: number;
}

export interface MeetingHostPlaceModel {
  id: number;
  region: any | null;
  city: any | null;
  locationCategory: any | null;
  location: any | null;

  requestHalls: HallModel[];

  fkRegionId: number;
  fkCityId: number;
  fkLocationCategoryId: number;
  fkLocationId: number;

  numberRegions: number;
  amountOfRentedArea: number;

  hallIds: number[];
}

// ===== Approval =====
export interface MeetingRequestApprovalModel {
  conditionsAndTermsApproval: boolean;
  financialFeesApproval: boolean;
  informationCorrectApproval: boolean;
   electronicPortalApproval: boolean;
}

// ===== Application Inbox =====
export interface ApplicantInboxRequestModel {
  id: number;
  requestNumber: string;

  hostPlaceEn: string | null;
  hostPlaceAr: string | null;

  nameAr: string;
  nameEn: string;

  cityAr: string;
  cityEn: string;

  entityAr: string;
  entityEn: string;

  shortName: string;

  serviceName: string | null;
  serviceNameAr: string;
  serviceNameEn: string;

  issueDate: string;
  dueDate: string;

  requestAssigneeName: string | null;
  managerName: string | null;

  employeeUserId : string | null;
  employeeNameAr: string;
  employeeNameEn: string;

  managerLicenceUserId:string;
  managerLicenceNameAr :string;
  managerLicenceNameEn:string;
  generalManagerUserId:string;
  generalManagerNameAr :string;
  generalManagerNameEn:string;

  timeProcessing: number;

  fkServiceId: number;
  fkStatusId: number;

  applicationNumber: string;

  statusNameAr: string;
  statusNameEn: string;

  processNameAr: string;
  processNameEn: string;

  processId: number;
  creationDate: string;

  visible: boolean;

  applicantNameAr: string | null;
  applicantNameEn: string | null;


}
export interface relatedRequestsModel {
  id:number,
  requestNumber:string,
  statusNameAr:string,
  statusNameEn:string,
  processNameAr:string,
  processNameEn:string,
  creationDate:string

}
export interface serviceAttachment {
attachmentUrl?:string

}

export interface Speaker {
  id: number;
  internalSpeakerId: number | null;
  requestNumber: string;
  lectureId: number | null;

  fullNameAr: string;
  fullNameEn: string;

  nationalityName: string | null;

  email: string;
  phoneNumber: string;

  countryCodeNumber: string;
  countryName: string | null;

  fkNationalityId: number | null;
  fkCountryId: number | null;

  fkDocumentTypeId: number | null;
  documentTypeAr: string | null;
  documentTypeEn: string | null;
  documentNumber: string | null;

  isExternalSpeaker: boolean;
}
