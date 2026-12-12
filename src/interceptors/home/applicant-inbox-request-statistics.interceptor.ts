import { ApplicantInboxRequestStatistics } from '@/models/home/applicant-inbox-request-statistics';
import { ModelInterceptorContract } from 'cast-response';

export class ApplicantInboxRequestStatisticsInterceptor
  implements ModelInterceptorContract<ApplicantInboxRequestStatistics>
{
  send(model: Partial<ApplicantInboxRequestStatistics>): Partial<ApplicantInboxRequestStatistics> {
    delete (model as any)['languageService'];
    return model;
  }

  receive(model: ApplicantInboxRequestStatistics): ApplicantInboxRequestStatistics {
    return model;
  }
}
