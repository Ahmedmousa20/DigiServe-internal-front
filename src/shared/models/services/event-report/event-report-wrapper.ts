import { MainEventReport } from "./main-event-report";
import { ReportBaseRequest } from "./report-base-request";

// const { send, receive } = new EventReportInterceptor();

// @InterceptModel({ send, receive })
export class EventReportWrapper  //extends BaseCrudModel<EventReportWrapper,  EventReportService> 
{
  // override $$__service_name__$$: string = 'EventReportService';
    reportBaseRequest?: ReportBaseRequest;
    mainEventReport?: MainEventReport;
}