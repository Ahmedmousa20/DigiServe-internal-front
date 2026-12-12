import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { InterceptModel } from 'cast-response';
import { Invoice } from '@/models/payment/invoice';
import { userProfile } from '@/models/features/Login/Profile';
import { ApplicationInboxRequest } from '@/models/features/applicationInboxRequest/applicationInboxRequest';
import { LectureService } from '@/services/Services/meetings/lecture.service';
import { LectureDetailsInterceptor } from '../../../../../interceptors/services/lecture/new/lecture.interceptor';
import { relatedRequestsModel } from '@/models/services/workshops/new/WorkshopReadModel';
import {
  MeetingRequestCategoryAndAddressModel
  , MeetingRequestDataModel
  , MeetingRequestOwnerDataModel
  , MeetingHostPlaceModel
  , MeetingRequestApprovalModel
  , serviceAttachment,
  HallModel,
  Speaker

} from '../../../../../core/Interfaces/interfaces';
import { RequestActionLog } from '../../request-action-log/request-action-log';

// types
// ===== Common helpers =====

const { send, receive } = new LectureDetailsInterceptor();

@InterceptModel({ send, receive })
export class LectureDetailsReadModel extends BaseCrudModel<
  LectureDetailsReadModel,
  LectureService
> {
  override $$__service_name__$$ = 'LectureService';

  // Root
  declare id: number;
  declare requestNumber: string;

  // ✅ Nested objects (Typed)
  declare meetingRequestCategoryAndAddressModel: MeetingRequestCategoryAndAddressModel;
  declare meetingRequestDataModel: MeetingRequestDataModel;
  declare meetingRequestOwnerDataModel: MeetingRequestOwnerDataModel;
  declare meetingHostPlaceModel: MeetingHostPlaceModel;
  declare meetingRequestApprovalModel: MeetingRequestApprovalModel;
  declare serviceAttachment: serviceAttachment[];
  declare applicationInboxRequest: ApplicationInboxRequest;
  declare relatedRequestsModel: relatedRequestsModel[];
  declare creationUser: userProfile;
  declare requestActionLogs: RequestActionLog[];
  declare externalSpeakerModel: Speaker;
  declare lectureDate: any;
  declare issueDateGregorian: any;

  // invoice
  declare invoice: Invoice | null;

  // ✅ Computed / Helper (اختياري — طالما interceptor بيحسبها)
  declare totalAttendees?: number;
  declare numberHalls?: number;
  declare totalArea?: number;
  declare rentedArea?: number;

  // ✅ Direct halls list
  // عندك في الريسبونس الحقيقي القاعات موجودة داخل meetingHostPlaceModel.requestHalls
  // لكن لو interceptor بيعمل flatten ويضيف halls هنا: خليه HallModel[]
  declare halls?: HallModel[];
  entityNameEn!: string;
  entityNameAr!: string;
}
