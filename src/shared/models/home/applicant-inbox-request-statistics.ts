import { InterceptModel } from 'cast-response';
import { BaseCrudModel } from '@/abstracts/base-crud-model';
import { ApplicantInboxRequestStatisticsService } from '@/services/home/applicant-inbox-request-statistics.service ';
import { ApplicantInboxRequestStatisticsInterceptor } from '../../../interceptors/home/applicant-inbox-request-statistics.interceptor';

const { send, receive } = new ApplicantInboxRequestStatisticsInterceptor();

@InterceptModel({ send, receive })
export class ApplicantInboxRequestStatistics extends BaseCrudModel<
  ApplicantInboxRequestStatistics,
  ApplicantInboxRequestStatisticsService
> {
  override $$__service_name__$$: string = 'ApplicantInboxRequestStatisticsService';

  declare decisionLogCount: number;
  declare myTasksCount: number;
  declare manageLinkedAccountCount: number;
  declare finalRequestsCount: number;

  constructor() {
    super();
  }
}
