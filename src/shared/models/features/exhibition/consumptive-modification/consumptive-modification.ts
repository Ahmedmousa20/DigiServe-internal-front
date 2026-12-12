import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InformativeModificationService } from '@/services/features/exhibition/informative-modification/informative-modification.service';
import { FormBuilder } from '@angular/forms';
import { InterceptModel } from 'cast-response';
import { Service } from '@/model-interceptors/master/service';
import { InformativeModificationInterceptor } from '../../../../../interceptors/services/informative/informative-modification.interceptor';
import { userProfile } from '../../Login/Profile';
import { Invoice } from '@/models/payment/invoice';
import { CommercialModificationService } from '@/services/features/exhibition/commecial-modification/commercial-modification-service';
import { InformativeDateModel } from '../informative-modification/informative-date-model';
import { InformativePlaceModel } from '../informative-modification/informative-place-model';
import { serviceAttachment } from '@/models/services/workshops/new/WorkshopReadModel';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';
import { ConsumptiveModificationService } from '@/services/features/exhibition/consumptive/consumptive-modification/consumptive-modification-service';

const { send, receive } = new InformativeModificationInterceptor();

@InterceptModel({ send, receive })
export class ConsumptiveModification extends BaseCrudModel<
  ConsumptiveModification,
  ConsumptiveModificationService
> {
  $$__service_name__$$: string = 'ConsumptiveModificationService';

  declare id: number;
  declare informativeId: number;
  declare nameAr: string;
  declare nameEn: string;
  declare shortName: string;
  declare serviceNameEn: string;
  declare serviceNameAr: string;
  declare statusNameEn: string;
  declare statusNameAr: string;
  declare requestNumber: string;
  declare fkServiceId: number;
  declare service: Service;
  declare creationUser: userProfile;
  declare durationDays: number;
  declare assigneeName: string;
  declare assigneeNameAr: string;
  declare invoice: Invoice | null;
  declare creationDate: string;
  declare isFeesNonRefundable: string;
  declare isCorrectInfo: string;
  declare isTermsAndConditions: string;
  consumptiveDate!: any;
  consumptivePlace!: any;
  consumptive!: any;
  inbox!: any;
  consumptiveModifyReason!: any;
  consumptiveModifyToggle!: any;
  regionObject!: any;
  cityObject!: any;
  locationCategory!: any;
  eventVenueSpace!: any;
  numberRegions!: any;
  amountOfRentedSpace!: any;
  locationDescription!: any;
  halls!: any;
  bokkEventLocationDocId!: string;
  workplanDocId!: string;
  parentApplicationNumber!: string;
  description!: string;
  descriptionAr!: string;
  goals!: string;

  issueDateGregorian!: any;
  issueDateHijri!: string;

  dueDateGregorian!: any;
  dueDateHijri!: string;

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
  generalEventPlanDocId!: string;
  productOwnershipDocId!: string;
  municipalLicenseDocId!: string;
  eventLayoutDocId!: string;

  //inbox

  // nameEn!: string;
  // nameAr!: string;
  neighborhood!: string;
  street!: string;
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
  consumptivePaymentMethods!: any;
  localParticipantsCount!: number;
  internationalParticipantsCount!: number;
  relatedRequests!: any;
  internationalAttendeesNumber!: number;
  localAttendeesNumber!: number;
  attendeesNumber!: number;
  requestActionLogs: RequestActionLog[] = [];
  isEventHeldOnSeparateDays!: boolean;
  entityNameEn!: string;
  entityNameAr!: string;
}
