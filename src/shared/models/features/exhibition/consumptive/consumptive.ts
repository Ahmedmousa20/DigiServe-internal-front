import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import { userProfile } from '../../Login/Profile';
import { serviceAttachment } from '@/models/services/workshops/new/WorkshopReadModel';
import { Invoice } from '@/models/payment/invoice';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { ConsumptiveInterceptor } from '../../../../../interceptors/services/consumptive/consumptive.interceptor';
import { ConsumptiveService } from '@/services/features/exhibition/consumptive/consumptive.service';

const { send, receive } = new ConsumptiveInterceptor();

@InterceptModel({ send, receive })
export class Consumptive extends BaseCrudModel<Consumptive, ConsumptiveService> {
  $$__service_name__$$ = 'ConsumptiveService';

  invoice: Invoice | null = null;
  // --- Summary fields ---

  creationUser!: userProfile;
  description!: string;
  descriptionAr!: string;
  goals!: string;
  nameEn!: string;
  nameAr!: string;
  requestNumber!: string;
  creationDate!: string;

  issueDateGregorian!: any;
  issueDateHijri!: string;

  dueDateGregorian!: any;
  dueDateHijri!: string;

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

  // --- Event date details ---

  timeFrom!: any;
  timeTo!: any;
  totalDays!: number;

  // --- Place info ---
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
  civilDefenseDocId!: string | null;
  //inbox

  // nameEn!: string;
  // nameAr!: string;
  neighborhood!: string;
  street!: string;
  locationDescription!: string;
  locationLink!: string;
  unifiedNumber!: string;
  isInsideKingdom!: boolean;
  isEventOwnerGovernmentOrOther!: boolean;
  serviceAttachments!: serviceAttachment[];
  applicationInbox: any;
  consumptiveMediaCoverageLevels!: any;
  consumptiveInternationalPreviousEventLocation!: any;
  consumptiveLocalPreviousEventLocation!: any;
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
  authorizedPersonName!: string;
  consumptiveActivity!: string;
  owningEntityName!: string;
  ownerEntityName!: string;
  phoneNumber!: string;
  consumptiveTargetEntities!: any;
  consumptiveTargetGroups!: any;
  consumptiveSponsors!: any;
  consumptiveSideEvent!: any;
  consumptiveProduct!: any;
  consumptiveAttendanceType!: any;
  consumptiveDates!: any;
  consumptivePaymentMethods!: any;
  localParticipantsCount!: number;
  internationalParticipantsCount!: number;
  relatedRequests!: any;
  internationalAttendeesNumber!: number;
  localAttendeesNumber!: number;
  attendeesNumber!: number;
  licenceNumber!: any;
  cityObject!: any;
  requestActionLogs: RequestActionLog[] = [];
  isEventHeldOnSeparateDays!: boolean;
  isLocalEvent!: boolean;
  entityNameEn!: string;
  entityNameAr!: string;
  isLocationCategoryPermenant!: boolean;
}
