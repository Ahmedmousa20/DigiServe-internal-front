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

const { send, receive } = new InformativeModificationInterceptor();

@InterceptModel({ send, receive })
export class CommercialModification extends BaseCrudModel<
  CommercialModification,
  CommercialModificationService
> {
  $$__service_name__$$: string = 'CommercialModificationService';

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
  commercialDate!: InformativeDateModel;
  commercialPlace!: any;
  commercialDetails!: any;
  commercialModifyToggle!: any;
  commercial!: any;
  inbox!: any;
  commercialModifyReason!: any;
  requestActionLogs!: any;
  regionObject!: any;
  cityObject!: any;
  locationCategory!: any;
  eventVenueSpace!: any;
  numberRegions!: any;
  amountOfRentedSpace!: any;
  locationDescription!: any;
  isLocationCategoryPermenant!: any;
  halls!: any;
  bokkEventLocationDocId!: string;
  workplanDocId!: string;
  municipalLicenseDocId!: string;
  siteOwnerApprovalDocId!: string;
  eventLayoutDocId!: string;
  parentApplicationNumber!: string;
  entityNameEn!: string;
  entityNameAr!: string;
}
