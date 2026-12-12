import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import { Service } from '@/model-interceptors/master/service';
import { InformativeModificationInterceptor } from '../../../../../interceptors/services/informative/informative-modification.interceptor';
import { userProfile } from '../../Login/Profile';
import { Invoice } from '@/models/payment/invoice';
import { ConferenceModificationService } from '@/services/features/summit/conference/conference-modification.service';
import { InformativeDateModel } from '../../exhibition/informative-modification/informative-date-model';
import { ForumModificationService } from '@/services/features/summit/forum/forum-modification.service';

const { send, receive } = new InformativeModificationInterceptor();

@InterceptModel({ send, receive })
export class ForumModification extends BaseCrudModel<ForumModification, ForumModificationService> {
  $$__service_name__$$: string = 'ForumModificationService';

  declare id: number;
  declare confernceId: number; // was =>   declare informativeId: number;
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
  summitDate!: InformativeDateModel;
  summitPlace!: any;
  forumPlace!: any;
  summitDetails!: any;
  summitModifyToggle!: any;
  inbox!: any;
  summitModifyReason!: any;
  requestActionLogs!: any;
  regionObject!: any;
  cityObject!: any;
  locationCategory!: any;
  location!: any;
  eventVenueSpace!: any;
  numberRegions!: any;
  amountOfRentedSpace!: any;
  locationDescription!: any;
  halls!: any;
  bokkEventLocationDocId!: string;
  workplanDocId!: string;
  parentApplicationNumber!: string;
  entityNameEn!: string;
  entityNameAr!: string;
}
