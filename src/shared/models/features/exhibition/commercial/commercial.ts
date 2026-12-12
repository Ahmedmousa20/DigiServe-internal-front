import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import { CommercialInterceptor } from '../../../../../interceptors/services/commercial/commercial.interceptor';
import { userProfile } from '../../Login/Profile';
import {
  relatedRequestsModel,
  serviceAttachment,
} from '@/models/services/workshops/new/WorkshopReadModel';
import { CommercialService } from '@/services/features/exhibition/commercial/commercial.service';
import { Invoice } from '@/models/payment/invoice';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';

const { send, receive } = new CommercialInterceptor();

@InterceptModel({ send, receive })
export class Commercial extends BaseCrudModel<Commercial, CommercialService> {
  $$__service_name__$$ = 'CommercialService';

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
  civilDefenseDocId!: string | null;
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
  commercialMediaCoverageLevels!: any;
  commercialInternationalPreviousEventLocation!: any;
  commercialLocalPreviousEventLocation!: any;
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
  commercialActivity!: string;
  owningEntityName!: string;
  ownerEntityName!: string;
  phoneNumber!: string;
  commercialTargetEntities!: any;
  commercialTargetGroups!: any;
  commercialSponsors!: any;
  commercialSideEvent!: any;
  commercialProduct!: any;
  localParticipantsCount!: number;
  internationalParticipantsCount!: number;
  relatedRequests: relatedRequestsModel[] = [];
  internationalAttendeesNumber!: number;
  localAttendeesNumber!: number;
  cityObject!: any;
  isLocalEvent!: boolean;

  requestActionLogs: RequestActionLog[] = [];
  localMenAttendeesNumber!: string;
  localWomenAttendeesNumber!: string;
  internationalMenAttendeesNumber!: string;
  internationalWomenAttendeesNumber!: string;
  hasAssociatedLecturesOrWorkshops!: boolean;
  speakersCount!: number;
  exhibitionAssociatedLecturesAndWorkshops!: string;
  entityNameEn!: string;
  entityNameAr!: string;
  isLocationCategoryPermenant!: boolean;
}
