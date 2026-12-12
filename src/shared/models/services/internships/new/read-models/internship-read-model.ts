import { InternshipService } from "@/services/Services/meetings/internships/new/internship.service";
import { InterceptModel } from "cast-response";
import { HallModel, LookupModel, MeetingHostPlaceModel, MeetingRequestApprovalModel, MeetingRequestDataModel, MeetingRequestOwnerDataModel, relatedRequestsModel, serviceAttachment } from "../../../workshops/new/WorkshopReadModel";
import { InternshipCategoryAndAddressReadModel } from "./internship-category-and-address-read-model";
import { ApplicationInboxRequest } from "@/models/features/applicationInboxRequest/applicationInboxRequest";
import { userProfile } from "@/models/features/Login/Profile";
import { Invoice } from "@/models/payment/invoice";
import { BaseCrudModel } from "@/abstracts/base-crud-model";
import { InternshipReadModelInterceptor } from "../../../../../../interceptors/services/internships/new/interhship-read-model.Interceptor";
import { RequestActionLog } from "@/models/services/request-action-log/request-action-log";
import { serviceAttachmentsModel } from "@/models/services/shared/service-attachment";
import { Lookup } from "@/models/features/lookups/Lookup/lookup";

const { send, receive } = new InternshipReadModelInterceptor();
@InterceptModel({ send, receive })
export class InternshipReadModel extends BaseCrudModel<InternshipReadModel, InternshipService> {
  override $$__service_name__$$ = 'InternshipService';
  declare id: number;
  declare requestNumber: string;
  declare applicationNumber: string;
  declare internshipCategoryAndAddressModel: InternshipCategoryAndAddressReadModel;
  declare meetingRequestDataModel: MeetingRequestDataModel;
  declare meetingRequestOwnerDataModel: MeetingRequestOwnerDataModel;
  declare meetingHostPlaceModel: MeetingHostPlaceModel;
  declare meetingRequestApprovalModel: MeetingRequestApprovalModel;
  declare serviceAttachments: serviceAttachmentsModel;
  declare applicationInboxRequest: ApplicationInboxRequest;
  declare relatedRequestsModel: relatedRequestsModel[];
  declare creationUser: userProfile;
  declare invoice: Invoice | null;
  declare totalAttendees?: number;
  declare numberHalls?: number;
  declare totalArea?: number;
  declare rentedArea?: number;
  declare halls?: HallModel[];
  declare requestActionLogs: RequestActionLog[];
  declare participantType: LookupModel;
  entityNameEn!: string;
  entityNameAr!: string;
}


