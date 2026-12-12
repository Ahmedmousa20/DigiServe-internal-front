import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import {
  receive,
  send,
} from '../../../../../interceptors/services/informative/informative.interceptor';
import {
  HallModel,
  MeetingHostPlaceModel,
  MeetingRequestApprovalModel,
  MeetingRequestCategoryAndAddressModel,
  MeetingRequestDataModel,
  MeetingRequestOwnerDataModel,
  relatedRequestsModel,
  serviceAttachment,
} from '../../workshops/new/WorkshopReadModel';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { userProfile } from '@/models/features/Login/Profile';
import { Invoice } from '@/models/payment/invoice';
import { gatheringDetailsService } from '@/services/Services/meetings/gathering/new/gathering-details.service';
import { RequestActionLog } from '../../request-action-log/request-action-log';

@InterceptModel({ send, receive })
export class gatheringDetailsReadModel extends BaseCrudModel<
  gatheringDetailsReadModel,
  gatheringDetailsService
> {
  override $$__service_name__$$ = 'GatheringDetailsService';

  // Root
  declare id: number;
  declare requestNumber: string;

  declare meetingRequestCategoryAndAddressModel: MeetingRequestCategoryAndAddressModel;
  declare meetingRequestDataModel: MeetingRequestDataModel;
  declare meetingRequestOwnerDataModel: MeetingRequestOwnerDataModel;
  declare meetingHostPlaceModel: MeetingHostPlaceModel;
  declare meetingRequestApprovalModel: MeetingRequestApprovalModel;
  declare serviceAttachment: serviceAttachment[];
  declare applicationInboxRequest: ApplicationInboxRequest;
  declare relatedRequestsModel: relatedRequestsModel[];
  declare creationUser: userProfile;

  // invoice
  declare invoice: Invoice | null;

  declare totalAttendees?: number;
  declare numberHalls?: number;
  declare totalArea?: number;
  declare rentedArea?: number;

  declare halls?: HallModel[];

  declare requestActionLogs: RequestActionLog[];
  entityNameEn!: string;
  entityNameAr!: string;
}
