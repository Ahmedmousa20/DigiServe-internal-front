import { InternshipModificationSummaryReadModel } from '@/models/services/internships/modification/read-models/internship-modification-summary-read-model.ts';
import { ModelInterceptorContract } from 'cast-response';

export class InternshipModificationSummaryInterceptor
  implements ModelInterceptorContract<InternshipModificationSummaryReadModel> {
  send(
    model: Partial<InternshipModificationSummaryReadModel>
  ): Partial<InternshipModificationSummaryReadModel> {
    delete (model as any)['totalAttendees'];
    return model;
  }

  receive(model: InternshipModificationSummaryReadModel): InternshipModificationSummaryReadModel {
    model.totalAttendees =
      model?.totalAttendees ??
      (model.baseRequest?.localAttendeesNumber ?? 0) +
      (model.baseRequest?.internationalAttendeesNumber ?? 0);

    return model;
  }
}
