import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import { userProfile } from '../../Login/Profile';
import {
  relatedRequestsModel,
  serviceAttachment,
} from '@/models/services/workshops/new/WorkshopReadModel';
import { Invoice } from '@/models/payment/invoice';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { ConferenceService } from '@/services/features/summit/conference/conference.service';
import { ConferenceInterceptor } from '../../../../../interceptors/services/conference/conference.interceptor';

const { send, receive } = new ConferenceInterceptor();

@InterceptModel({ send, receive })
export class Conference extends BaseCrudModel<Conference, ConferenceService> {
  $$__service_name__$$ = 'ConferenceService';

  invoice: Invoice | null = null;
  creationUser!: userProfile;
  description!: string;
  descriptionAr!: string;
  goals!: string;
  nameEn!: string;
  nameAr!: string;
  requestNumber!: string;
  creationDate!: string;
  hasAccompanyingExhibition?: boolean;
  issueDateGregorian!: any;
  issueDateHijri!: string;

  dueDateGregorian!: any;
  dueDateHijri!: string;
  hasAccompanyingEvents!: boolean;
  hasEventSponsors!: boolean;
  statusNameAr!: string;
  statusNameEn!: string;
  licenseTypeAr!: string;
  licenseTypeEn!: string;

  cityNameAr!: string;
  cityNameEn!: string;

  locationName!: string;
  location!: string;
  ownerName!: string;
  currentLicenseNumber!: string;

  timeFrom!: any;
  timeTo!: any;
  totalDays!: number;
  regionNameAr!: string;
  regionNameEn!: string;
  siteClassification!: string;

  workplanDocId!: string;
  generalEventPlanDocId!: string;
  bokkEventLocationDocId!: string;
  productOwnershipDocId!: string;
  municipalLicenseDocId!: string;
  eventLayoutDocId!: string;
  siteOwnerApprovalDocId!: string;
  civilDefenseDocId!: string;
  neighborhood!: string;
  street!: string;
  locationDescription!: string;
  locationLink!: string;
  unifiedNumber!: string;
  isInsideKingdom!: boolean;
  isEventOwnerGovernmentOrOther!: boolean;
  serviceAttachments!: serviceAttachment[];
  applicationInbox: any;
  summitMediaCoverageLevels!: any;
  summitInternationalPreviousEventLocation!: any;
  summitLocalPreviousEventLocation!: any;
  classificationGroup!: any;
  economicSection!: any;
  category!: any;
  isRepeated!: boolean;
  eventLocalOccurrencesPerYear!: number;
  eventUInternationalOccurrencesPerYear!: number;
  vision!: string;
  message!: string;
  website!: string;
  shortName!: string;
  email!: string;
  responsiblePersonName!: string;
  businessActivity!: string;
  owningEntityName!: string;
  ownerEntityName!: string;
  mobileNumber!: string;
  summitTargetEntities!: any;
  summitTargetGroups!: any;
  summitSponsors!: any;
  summitSideEvent!: any;
  localParticipantsCount!: number;
  internationalParticipantsCount!: number;
  relatedRequests: relatedRequestsModel[] = [];
  internationalAttendeesNumber!: number;
  localAttendeesNumber!: number;
  cityObject!: any;
  requestActionLogs: RequestActionLog[] = [];
  amountOfRentedSpaceForParticipants!: number;
  createdDate!: string;
  locationNameAr!: string;
  locationNameEn!: string;
  isLocationCategoryPermenant!: boolean;
  entityEn!: string;
  entityAr!: string;
  eventVenueSpace!: any;
  amountOfRentedSpace!: any;
  serviceNameEn?: string;
  serviceNameAr!: string;
  isLocalEvent!: boolean;
  processInstanceId!: string;

  hostPlaceEn?: string;
  hostPlaceAr?: string;

  inboxIssueDate?: string;
  inboxCreationDate?: string;

  issueDate?: string;
  dueDate?: string;

  employeeNameAr?: string;
  employeeNameEn?: string;
  managerLicenceNameAr?: string;
  managerLicenceNameEn?: string;
  managerLicenceUserId?: string;
  fkStatusId?: number;
  fkCityId?: number;
  fkRegionId?: number;
  isFeesNonRefundableAfterApproval?: boolean;
  addedToElectronicPortalCalendar?: boolean;
  confirmInformationAccuracy?: boolean;
  agreeToTermsAndConditions?: boolean;
  paymentValue?: string;
  hasFees?: boolean;
  numberOfPermanentJobs?: number;
  numberOfTemporaryJobs?: number;
  region?: string;
  city?: string;
  fkServiceId?: number;
  parentApplicationNumber?: string;
  authorizationLetterAttachmentDocId?: string;
  summitPaymentMethods?: any[];
  halls!: any[];
  eventManager!: any;
  locationCategory!: any;
  applicationInboxRequest?: any;
  topicDescription?: string;
  hasExternalSpeakers?: boolean;
  hasRegisteredAuthoritySpeakers?: boolean;
  localMenAttendeesNumber!: string;
  localWomenAttendeesNumber!: string;
  internationalMenAttendeesNumber!: string;
  internationalWomenAttendeesNumber!: string;
  hasAssociatedLecturesOrWorkshops?: boolean;
  licenceNumber!: string;
  entityNameEn!: string;
  entityNameAr!: string;
}
