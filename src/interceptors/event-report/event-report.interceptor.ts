import { MainEventReport } from "@/models/services/event-report/main-event-report";
import { ModelInterceptorContract } from "cast-response";

export class EventReportInterceptor implements ModelInterceptorContract<MainEventReport> {
  receive(model: MainEventReport): MainEventReport {
    return model;
  }
  send(model: Partial<MainEventReport>): Partial<MainEventReport> {
    return model;
  }
}
