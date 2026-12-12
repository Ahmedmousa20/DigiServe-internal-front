import { LookupModel, MeetingRequestCategoryAndAddressModel } from "../../../workshops/new/WorkshopReadModel";

export interface InternshipCategoryAndAddressReadModel extends MeetingRequestCategoryAndAddressModel {
  fkInternshipTypeId: number;
  internshipType: LookupModel;
  organizationTechnicalVocationalInternshipDocId: string | null;
  professionalAccreditationNumber: string | null;
}
