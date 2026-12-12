import { BaseCrudModel } from "@/abstracts/base-crud-model";
import { InterceptModel } from "cast-response";
import { updateInternalEmployeeInterceptor } from "../../../../../interceptors/services/workshops/new/updateInternalEmployee.Interceptor";
import { WorkshopInternalUpdateEmployeeService } from "@/services/Services/meetings/workshop-internal-update-employee.service";
import { LectureInternalUpdateEmployeeService } from "@/services/Services/meetings/lecture/lecture-internal-update-employee.service";
export interface UpdateWorkshopDateModel {
  issueAppointment: string | null;
  dueAppointment: string | null;
  issueDateGregorian: string | null | undefined;
  dueDateGregorian: string | null | undefined;
  issueDateHijri: string | null;
  dueDateHijri: string | null;
}
export interface UpdateWorkshopNameModel {

  nameEn: string | null;
  nameAr: string | null;
  shortName: string | null;
}
const { send, receive } = new updateInternalEmployeeInterceptor();

@InterceptModel({ send, receive })
export class updateInternalEmployee extends BaseCrudModel<
  updateInternalEmployee,
  LectureInternalUpdateEmployeeService
> {
  override $$__service_name__$$ = 'LectureInternalUpdateEmployeeService';
  declare dateModel: UpdateWorkshopDateModel | null;
  declare nameModel: UpdateWorkshopNameModel | null;
  declare requestNumber: string;
}
