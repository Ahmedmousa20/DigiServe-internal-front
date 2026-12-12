import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import { InformativeService } from '@/services/features/exhibition/informative/informative.service';
import { InformativeInterceptor } from '../../../../../interceptors/services/informative/informative.interceptor';
import { userProfile } from '../../Login/Profile';
import { InvoiceModel } from '../../../../../core/Interfaces/InvoiceModel';
import {
  relatedRequestsModel,
  serviceAttachment,
} from '@/models/services/workshops/new/WorkshopReadModel';
import { RequestActionLog } from '@/models/services/request-action-log/request-action-log';

const { send, receive } = new InformativeInterceptor();

@InterceptModel({ send, receive })
export class Informative extends BaseCrudModel<Informative, InformativeService> {
  $$__service_name__$$ = 'InformativeService';

  invoice: InvoiceModel | null = null;
  // --- Summary fields ---

  creationUser!: userProfile;
  description!: string;
  descriptionAr!: string;
  goals!: string;
  nameEn!: string;
  nameAr!: string;
  requestNumber!: string;
  createdDate!: string;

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
  ownerName!: string;
  currentLicenseNumber!: string;
  civilDefenseDocId!: string | null;
  // --- Event date details ---

  timeFrom!: string;
  timeTo!: string;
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
  siteOwnerApprovalDocId!: string;
  eventLayoutDocId!: string;

  //inbox

  // nameEn!: string;
  // nameAr!: string;
  neighborhood!: string;
  street!: string;
  locationDescription!: string;
  locationLink!: string;

  serviceAttachments!: serviceAttachment[];
  applicationInbox: any;
  informativeMediaCoverageLevels!: any;
  relatedRequests: relatedRequestsModel[] = [];
  requestActionLogs!: RequestActionLog[];
  entityNameEn!: string;
  entityNameAr!: string;
  isLocationCategoryPermenant!: boolean;
}
